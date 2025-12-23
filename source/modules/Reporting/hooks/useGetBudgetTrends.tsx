import {View, Text} from 'react-native';
import React, {useCallback} from 'react';
import useApi from '../../../hooks/useApi';
import {BudgetTrendResponse} from '../types';
import useToast from '../../../hooks/useToast';
import {useFocusEffect} from '@react-navigation/native';

const useGetBudgetTrends = (type: string) => {
  const [expenseChartData, setExpenseChartData] =
    React.useState<BudgetTrendResponse>();
  const {loading: isExpenseChartLoading, makeApiCall} = useApi({
    url: `/auth/trends/budget-trends?type=${type}`,
    method: 'GET',
  });

  const {showToast} = useToast();
  const getExpenseChartData = async () => {
    let {response, error} = await makeApiCall<undefined, BudgetTrendResponse>();
    if (response?.success) {
      setExpenseChartData(response);
    }

    if (!response?.success && response?.message) {
      showToast('error', response.message);
      setExpenseChartData(undefined);
    }

    if (error) {
      showToast('error', error.message);
      setExpenseChartData(undefined);
    }
  };

  useFocusEffect(
    useCallback(() => {
      if (type) {getExpenseChartData();}
    }, [type]),
  );

  return {
    expenseChartData,
    getExpenseChartData,
    isExpenseChartLoading,
  };
};

export default useGetBudgetTrends;
