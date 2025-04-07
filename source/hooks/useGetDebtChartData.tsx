import {View, Text} from 'react-native';
import React, {useCallback} from 'react';
import useApi from './useApi';
import {IAllBillsRes, IBills, ICategoriesRes} from './index.type';
import useToast from './useToast';
import {useFocusEffect} from '@react-navigation/native';

const useGetDebtChartData = () => {
  const [debtChartData, setDebtChartData] = React.useState();
  const {loading:isDebtChartDataLoading , makeApiCall} = useApi({
    url: '/auth/debts/progress',
    method: 'GET',
  });
  const {showToast} = useToast();

  const getDebtChartData = async () => {
    const {response, error} = await makeApiCall();

    console.log("Progress =>",response);

    if (response?.success) {
        setDebtChartData(response.bills);
    }

    if (!response?.success && response?.message) {
      showToast('error', response.message);

      setDebtChartData(undefined);
    }
    if (error) {
      showToast('error', error.message);
      setDebtChartData(undefined);
    }
  };

  useFocusEffect(
    useCallback(() => {
        getDebtChartData();
    }, []),
  );

  return {debtChartData, getDebtChartData, isDebtChartDataLoading};
};

export default useGetDebtChartData;