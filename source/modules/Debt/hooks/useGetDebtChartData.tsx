import {View, Text} from 'react-native';
import React, {useCallback, useState} from 'react';
import useApi from '../../../hooks/useApi';
import {DebtProgressDataset, DebtProgressResponse} from '../types';
import useToast from '../../../hooks/useToast';
import {useFocusEffect} from '@react-navigation/native';

const useGetDebtChartData = () => {
  const [debtChartData, setDebtChartData] =
    React.useState<DebtProgressResponse>();
  const [labels, setLabels] = useState<string[]>();
  const {loading: isDebtChartDataLoading, makeApiCall} = useApi({
    url: '/auth/debts/progress',
    method: 'GET',
  });
  const {showToast} = useToast();

  const getDebtChartData = async () => {
    const {response, error} = await makeApiCall<
      DebtProgressDataset,
      DebtProgressResponse
    >();

    if (response?.success) {
      setLabels(response.xAxisData);
      setDebtChartData(response);
    }

    if (!response?.success && response?.message) {
      setLabels(undefined);
      setDebtChartData(undefined);
    }
    if (error) {
      setLabels(undefined);
      setDebtChartData(undefined);
    }
  };

  useFocusEffect(
    useCallback(() => {
      getDebtChartData();
    }, []),
  );

  return {
    labels,
    debtChartData,
    getDebtChartData,
    isDebtChartDataLoading,
  };
};

export default useGetDebtChartData;
