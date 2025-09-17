import { View, Text } from 'react-native';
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

  // Store old expense details for analytics when editing
  const [oldExpenseDetails, setOldExpenseDetails] = React.useState<{
    category: string;
    amount: number;
    date: string;
  } | null>(null);

  const saveExpense = async (formData: ISaveExpensesReq) => {
    const { response, error } = await makeApiCall<
      ISaveExpensesReq,
      ISaveBudgetRes
    >(formData);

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

      return response;
    }

    if (!response?.success && response?.message) {
      showToast('error', response.message);
      return response;
    }
    if (error) {
      showToast('error', error.message);
    }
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
