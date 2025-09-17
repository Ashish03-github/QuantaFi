import React from 'react';
import useApi from '../../../hooks/useApi';
import useToast from '../../../hooks/useToast';
import {DebtsResponse} from '../types';
import {IBills, ISaveBillRes} from '../../../hooks/index.type';
import analyticsService from '../../../utils/analytics';

interface DebtPayload {
  name: string;
  initialAmount: string | number;
  interestRate: string | number;
  minimumPayment: string | number;
  dueDate: string;
  daysBefore: string;
  // timeOfDay: string;
  type: string;
}

const useSaveDebt = (debtId?: string) => {
  const {loading, makeApiCall} = useApi({
    url: debtId ? `/auth/debts/update/${debtId}` : '/auth/add-debt',
    method: debtId ? 'PUT' : 'POST',
  });

  const {showToast} = useToast();

  // Store old debt details for analytics when editing
  const [oldDebtDetails, setOldDebtDetails] = React.useState<{
    initialAmount: number;
    minimumPayment: number;
    dueDate: string;
    interestRate: number;
    daysBefore: string;
  } | null>(null);

  const saveDebt = async (formData: DebtPayload) => {
    //console.log("Form Data =>",formData);

    let {response, error} = await makeApiCall<DebtPayload, DebtsResponse>(
      formData,
    );

    if (response?.success) {
      showToast('success', response.message);
      if (debtId) {
        analyticsService.logDebtEdited(
          debtId,
          Number(formData.initialAmount),
          formData.type,
          formData.dueDate,
          Number(formData.minimumPayment),
          oldDebtDetails?.initialAmount,
          oldDebtDetails?.minimumPayment,
          oldDebtDetails?.dueDate,
          oldDebtDetails?.interestRate,
          oldDebtDetails?.daysBefore,
        );
      } else {
        analyticsService.logDebtAdded(
          response.debt?.[0]?._id || 'unknown',
          Number(formData.initialAmount),
          formData.type,
          formData.dueDate,
          Number(formData.minimumPayment),
        );
      }
    }

    if (response?.success && response?.warning) {
      showToast('warning', response.warning);
    }

    if (!response?.success && response?.message) {
      showToast('error', response.message);
    }

    if (error) {
      showToast('error', error.message);
    }

    return {response};
  };

  // Method to set old debt details for analytics when editing
  const setOldDebtDetailsForAnalytics = React.useCallback(
    (details: {
      initialAmount: number;
      minimumPayment: number;
      dueDate: string;
      interestRate: number;
      daysBefore: string;
    }) => {
      setOldDebtDetails(details);
    },
    [],
  );

  return {loading, saveDebt, setOldDebtDetailsForAnalytics};
};

export default useSaveDebt;
