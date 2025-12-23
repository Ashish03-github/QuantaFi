import { View, Text } from 'react-native';
import React, { useCallback } from 'react';
import useApi from '../../../hooks/useApi';
import { IBudgetChartDataRes } from '../../../hooks/index.type';
import useToast from '../../../hooks/useToast';
import { useFocusEffect } from '@react-navigation/native';

const useGetExpensesAgainstBudget = ({
  startDate,
  endDate,
}: {
  startDate: string;
  endDate: string;
}) => {
  const [chartData, setChartData] = React.useState<IBudgetChartDataRes>();
  const { loading: getChartDataLoading, makeApiCall } = useApi({
    url: `/auth/budget/getExpensesVsBudget?startDate=${startDate}&endDate=${endDate}`,
    method: 'GET',
  });
  const { showToast } = useToast();

  const getChartData = async () => {
    const { response, error } = await makeApiCall<
      undefined,
      IBudgetChartDataRes
    >();
    // console.log('startDate', startDate);
    // console.log('endDate', endDate);
    // console.log(response);

    if (response?.success) {
      setChartData(response);
    }

    if (!response?.success && response?.message) {
      // showToast('error', response.message);

      setChartData(undefined);
    }
    if (error) {
      // showToast('error', error.message);
      setChartData(undefined);
    }
  };

  useFocusEffect(
    useCallback(() => {
      if (startDate && endDate) { getChartData(); }
    }, [startDate, endDate]),
  );

  return { getChartDataLoading, getChartData, chartData };
};

export default useGetExpensesAgainstBudget;
