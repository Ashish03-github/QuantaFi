import {View, Text} from 'react-native';
import React, {useCallback} from 'react';
import useApi from './useApi';
import {IChartDataRes} from './index.type';
import useToast from './useToast';
import {useFocusEffect} from '@react-navigation/native';

const useGetExpensesAgainstBudget = ({
  startDate,
  endDate,
}: {
  startDate: string;
  endDate: string;
}) => {
  const [chartData, setChartData] = React.useState<IChartDataRes>();
  const {loading: getChartDataLoading, makeApiCall} = useApi({
    url: `/auth/budget/getExpensesVsBudget?startDate=${startDate}&endDate=${endDate}`,
    method: 'GET',
  });
  const {showToast} = useToast();

  const getChartData = async () => {
    const {response, error} = await makeApiCall<undefined, IChartDataRes>();

    if (response?.success) {
      setChartData({
        success: true,
        message: 'Expenses vs Budget data retrieved successfully.',
        xAxisData: ['Aug 24', 'Aug 24', 'Aug 24', 'Aug 24', 'Aug 24'],
        datasets: [
          {
            values: [{y: 400}, {y: 410}, {y: 380}, {y: 400}, {y: 400}],
            label: 'Budget',
            config: {
              color: '#4ED28B',
              circleColor: '#4ED28B',
            },
          },
          {
            values: [{y: 300}, {y: 230}, {y: 360}, {y: 310}, {y: 100}],
            label: 'Expenses',
            config: {
              color: '#88E1FA',
              circleColor: '#88E1FA',
            },
          },
        ],
      });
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
      if (startDate && endDate) getChartData();
    }, [startDate, endDate]),
  );

  return {getChartDataLoading, getChartData, chartData};
};

export default useGetExpensesAgainstBudget;
