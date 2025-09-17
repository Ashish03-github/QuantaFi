import {View, Text} from 'react-native';
import React, {useCallback} from 'react';
import useApi from '../../../hooks/useApi';
import {IBills, IPastBillsRes} from '../types';
import useToast from '../../../hooks/useToast';
import {useFocusEffect} from '@react-navigation/native';
import {IfilterState} from '../types';

const useGetPastBills = (filterState: IfilterState) => {
  const [pastBills, setPastBills] = React.useState<IBills[] | undefined>([]);
  const {loading: isPastBillsLoading, makeApiCall} = useApi({
    url: `/auth/bill/past?page=1&limit=10&category=${filterState.category}&status=${filterState.status}&recurrence=${filterState.recurrence}&startDate=${filterState.startDate}&endDate=${filterState.endDate}&sort=${filterState.sortOrder}`,
    method: 'GET',
  });
  const {showToast} = useToast();

  const getPastBills = async () => {
    const {response, error} = await makeApiCall<undefined, IPastBillsRes>();

    if (response?.success) {
      setPastBills(response.pastBills);
    }

    if (!response?.success && response?.message) {
      showToast('error', response.message);

      setPastBills(undefined);
    }
    if (error) {
      showToast('error', error.message);
      setPastBills(undefined);
    }
  };

  useFocusEffect(
    useCallback(() => {
      getPastBills();
    }, [filterState]),
  );

  return {pastBills, getPastBills, isPastBillsLoading};
};

export default useGetPastBills;
