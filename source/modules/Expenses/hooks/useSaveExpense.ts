import React from 'react';
import useApi from '../../../hooks/useApi';
import { ISaveExpensesReq } from '../types';
import { ISaveBudgetRes } from '../../../hooks/index.type';
import useToast from '../../../hooks/useToast';
import analyticsService from '../../../utils/analytics';

const useSaveExpense = ({ id }: { id?: string }) => {
  const { loading: getOrSaveExpenseLoading, makeApiCall } = useApi({
    url: id ? `/auth/expense/${id}` : '/auth/expense',
    method: id ? 'PATCH' : 'POST',
  });
  const { showToast } = useToast();

  const [oldExpenseDetails, setOldExpenseDetails] = React.useState<{
    category: string;
    amount: number;
    date: string;
  } | null>(null);

  const saveExpense = async (formData: ISaveExpensesReq) => {
    // console.log('Saving expense with form data:', formData);
    const requestData: ISaveExpensesReq = {
      category: formData.category,
      amount: formData.amount,
      date: formData.date,
      merchantName: formData.merchantName || '',
    };

    const { response, error } = await makeApiCall<
      ISaveExpensesReq,
      ISaveBudgetRes
    >(requestData);

    // console.log('Save Expense Response:', response, 'Error:', error);

    if (response?.success) {
      showToast('success', response.message);
      if (id) {
        analyticsService.logExpenseEdited(
          id,
          formData.category,
          Number(formData.amount),
          formData.date,
          oldExpenseDetails?.category,
          oldExpenseDetails?.amount,
          oldExpenseDetails?.date
        );
      } else {
        analyticsService.logExpenseAdded(
          response.budget._id || 'unknown',
          formData.category,
          Number(formData.amount),
          formData.date
        );
      }

      return { response };
    }

    if (!response?.success && response?.message) {
      showToast('error', response.message);
      return { response };
    }
    if (error) {
      showToast('error', error.message);
      return { response: undefined };
    }

    return { response };
  };

  // Method to set old expense details for analytics when editing
  const setOldExpenseDetailsForAnalytics = React.useCallback(
    (details: {
      category: string;
      amount: number;
      date: string;
    }) => {
      setOldExpenseDetails(details);
    },
    [],
  );

  return { getOrSaveExpenseLoading, saveExpense, setOldExpenseDetailsForAnalytics };
};

export default useSaveExpense;
