import React, { useCallback } from 'react';
import useApi from '../../../hooks/useApi';
import { RecentExpense, RecentExpensesResponse } from '../../Expenses/types';
import { useFocusEffect } from '@react-navigation/native';

const useGetRecentExpenses = () => {
  const [recentExpenses, setResetExpenses] = React.useState<RecentExpense[]>(
    [],
  );

  const { loading: isRecentExpenseLoading, makeApiCall } = useApi({
    url: '/auth/expense/recent',
    method: 'GET',
  });

  const getRecentExpenses = async () => {
    const { response, error } = await makeApiCall<
      undefined,
      RecentExpensesResponse
    >();

    if (response?.success) {
      setResetExpenses(response.expenses);
    }

    if (!response?.success && response?.message) {
      setResetExpenses([]);
    }

    if (error) {
      setResetExpenses([]);
    }
  };

  useFocusEffect(
    useCallback(() => {
      getRecentExpenses();
    }, []),
  );

  return {
    recentExpenses,
    getRecentExpenses,
    isRecentExpenseLoading,
  };
};

export default useGetRecentExpenses;
