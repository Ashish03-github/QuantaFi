import React, {useCallback, useState} from 'react';
import useApi from '../../../hooks/useApi';
import {CategoryExpenseResponse} from '../types';
import useToast from '../../../hooks/useToast';
import {useFocusEffect} from '@react-navigation/native';

const useGetActualVsProjectedChartData = (category: string = '') => {
  const [
    actualVsProjectedExpenseChartData,
    setActualVsProjectedExpenseChartData,
  ] = React.useState<CategoryExpenseResponse>();
  const [xAxisData, setxAxisData] = useState<string[]>([]);
  const {loading: actualVsProjectedExpenseChartLoading, makeApiCall} = useApi({
    url: `/auth/trends/actual-vs-projected?months=6&categories=${category}`,
    method: 'GET',
  });

  const {showToast} = useToast();

  const getActualVsProjectedExpenseChartData = async () => {
    let {response, error} = await makeApiCall<
      undefined,
      CategoryExpenseResponse
    >();

    if (response?.success) {
      //console.log("RESPONSE =>",response);
      
      //setxAxisData(response.xAxisData);
      setActualVsProjectedExpenseChartData(response);
    }

    if (!response?.success && response?.message) {
      //showToast('error', response.message);
      setxAxisData([]);
      setActualVsProjectedExpenseChartData(undefined);
    }

    if (error) {
      //showToast('error', error.message);
      setxAxisData([]);
      setActualVsProjectedExpenseChartData(undefined);
    }
  };

  useFocusEffect(
    useCallback(() => {
      getActualVsProjectedExpenseChartData();
    }, [category]),
  );

  return {
    xAxisData,
    actualVsProjectedExpenseChartData,
    getActualVsProjectedExpenseChartData,
    actualVsProjectedExpenseChartLoading,
  };
};

export default useGetActualVsProjectedChartData;
