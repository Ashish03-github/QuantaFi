import useApi from './useApi';
import useToast from './useToast';
import {DebtsResponse, IBills, ISaveBillRes} from './index.type';
import analyticsService from '../utils/analytics';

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

  return {loading, saveDebt};
};

export default useSaveDebt;
