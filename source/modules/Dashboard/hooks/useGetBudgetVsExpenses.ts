import React, { useCallback } from 'react';
import { MonthlyBudgetData, MonthlyBudgetResponse } from '../types';
import { useToast } from '../../../hooks';
import useApi from '../../../hooks/useApi';
import { useFocusEffect } from '@react-navigation/native';

const useGetBudgetVsExpenses = () => {
  let [budgetVsExpensesData, setBudgetVsExpensesData] = React.useState<MonthlyBudgetData[]>([]);
  let { loading: isBudgetVsExpensesLoading, makeApiCall } = useApi({
    url: '/auth/budget-vs-expenses-dash',
    method: 'GET',
  });
  const { showToast } = useToast();

  const getBudgetVsExpenses = async () => {
    let { response, error } = await makeApiCall<undefined, MonthlyBudgetResponse>();
    if (response?.success) {
      setBudgetVsExpensesData(response.data);
    }

    if (!response?.success && response?.message) {
      // showToast('error', response.message);

      setBudgetVsExpensesData([]);
    }
    if (error) {
      // showToast('error', error.message);
      setBudgetVsExpensesData([]);
    }
  };

  useFocusEffect(
    useCallback(() => {
      getBudgetVsExpenses();
    }, [])
  );

  return {
    budgetVsExpensesData,
    getBudgetVsExpenses,
    isBudgetVsExpensesLoading,
  };
};

export default useGetBudgetVsExpenses;
