import {View, Text} from 'react-native';
import React, {useCallback} from 'react';
import useApi from '../../../hooks/useApi';
import {IChartDataRes} from '../types';
import useToast from '../../../hooks/useToast';
import {useFocusEffect} from '@react-navigation/native';

const useGetExpensesChart = ({
  startDate,
  endDate,
}: {
  startDate: string;
  endDate: string;
}) => {
  const [chartData, setChartData] = React.useState<IChartDataRes>();
  const {loading: getChartDataLoading, makeApiCall} = useApi({
    url: `/auth/expense/budget-vs-expenses?startDate=${startDate}&endDate=${endDate}`,
    method: 'GET',
  });
  const {showToast} = useToast();

  const getChartData = async () => {
    const {response, error} = await makeApiCall<undefined, IChartDataRes>();
    // console.log('startDate', startDate);
    // console.log('endDate', endDate);
    // console.log("Expenses Chart =>",response);

    if (response?.success) {
      // setChartData(response);
      setChartData(response);
    }

    if (!response?.success && response?.message) {
      showToast('error', response.message);

      setChartData(undefined);
    }
    if (error) {
      showToast('error', error.message);
      setChartData(undefined);
    }
  };

  useFocusEffect(
    useCallback(() => {
      if (startDate && endDate) {getChartData();}
    }, [startDate, endDate]),
  );

  return {getChartDataLoading, getChartData, chartData};
};

export default useGetExpensesChart;
