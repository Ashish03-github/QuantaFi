import {View, Text} from 'react-native';
import React, {useCallback, useState} from 'react';
import useApi from './useApi';
import {DebtProgressDataset, DebtProgressResponse, IAllBillsRes, IBills, ICategoriesRes} from './index.type';
import useToast from './useToast';
import {useFocusEffect} from '@react-navigation/native';

const useGetDebtChartData = () => {
  const [debtChartData, setDebtChartData] = React.useState<DebtProgressDataset>();
  const [labels, setLabels] = useState<string[]>()
  const {loading:isDebtChartDataLoading , makeApiCall} = useApi({
    url: '/auth/debts/progress',
    method: 'GET',
  });
  const {showToast} = useToast();

  const getDebtChartData = async () => {
    const {response, error} = await makeApiCall<DebtProgressDataset,DebtProgressResponse>();

    console.log("Progress =>",response);

    if (response?.success) {
      setLabels(response.labels)
      setDebtChartData(response);
    }

    if (!response?.success && response?.message) {
      showToast('error', response.message);
      setLabels(undefined)
      setDebtChartData(undefined);
    }
    if (error) {
      showToast('error', error.message);
      setLabels(undefined)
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
    isDebtChartDataLoading
  };
};

export default useGetDebtChartData;