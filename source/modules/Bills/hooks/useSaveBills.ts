import React from 'react';
import useApi from '../../../hooks/useApi';
import useToast from '../../../hooks/useToast';
import { IBills } from '../types';
import analyticsService from '../../../utils/analytics';
import { ISaveBillRes } from '../../../hooks/index.type';

interface IBillDetails {
  name: string;
  amount: string | number;
  dueDate: string;
  recurrence: string;
  category: string;
  paymentMethod: any;
  notes: string;
  status: string;
  daysBefore: string;
  // timeOfDay: string;
  type: string;
}

const useSaveBills = (billId?: string) => {
  // console.log("Bill Id =>",billId)
  const { loading, makeApiCall } = useApi({
    url: billId ? `/auth/bills/${billId}` : '/auth/bills',
    method: billId ? 'PUT' : 'POST',
  });

  const { showToast } = useToast();

  const [oldBillDetails, setOldBillDetails] = React.useState<{
    category: string;
    amount: number;
    dueDate: string;
    recurrence: string;
    paymentMethod: string;
  } | null>(null);

  const addbillsDetailsToAnalytics = (formData: IBillDetails, response: ISaveBillRes) => {
    if (billId) {
      analyticsService.logBillEdited(
        billId,
        formData.category,
        Number(formData.amount),
        formData.dueDate,
        formData.recurrence,
        formData.paymentMethod,
        oldBillDetails?.category,
        oldBillDetails?.amount,
        oldBillDetails?.dueDate,
        oldBillDetails?.recurrence,
        oldBillDetails?.paymentMethod
      );
    } else {
      analyticsService.logBillAdded(
        response?.bill._id || 'unknown',
        formData.category,
        Number(formData.amount),
        formData.dueDate,
        formData.recurrence,
        formData.paymentMethod,
      );
    }
  };

  const saveBill = async (formData: IBillDetails) => {
    let { response, error } = await makeApiCall<IBillDetails, ISaveBillRes>(
      formData,
    );

    if (response?.success) {
      showToast('success', response.message);
      addbillsDetailsToAnalytics(formData, response);
      if (response.warning) {
        showToast('warning', response.warning);
      }
    } else {
      if (!response?.success && response?.message) {
        showToast('error', response.message);
      }
      if (error) {
        showToast('error', error.message);
      }
    }

    return { response };
  };

  // Method to set old bill details for analytics when editing
  const setOldBillDetailsForAnalytics = React.useCallback(
    (details: {
      category: string;
      amount: number;
      dueDate: string;
      recurrence: string;
      paymentMethod: string;
    }) => {
      setOldBillDetails(details);
    },
    [],
  );

  return { loading, saveBill, setOldBillDetailsForAnalytics };
};

export default useSaveBills;
