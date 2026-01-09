import {View, Text} from 'react-native';
import React, {useCallback} from 'react';
import useApi from '../../../hooks/useApi';
import {IAllBillsRes, IBills, ICategoriesRes} from '../types';
import useToast from '../../../hooks/useToast';
import {useFocusEffect} from '@react-navigation/native';
import { IfilterState } from '../types';

const useGetUpcomingBills = (filterState:IfilterState) => {
  const [upcomingBills, setUpcomingBills] = React.useState<IBills[] | undefined>([]);
  const {loading: isUpcomingBillsLoading, makeApiCall} = useApi({
    url: `/auth/bills/upcoming?page=1&limit=10&category=${filterState.category}&status=${filterState.status}&recurrence=${filterState.recurrence}&startDate=${filterState.startDate}&endDate=${filterState.endDate}&sort=${filterState.sortOrder}`,
    method: 'GET',
  });

  const {showToast} = useToast();

  const getUpcomingBills = async () => {
    const {response, error} = await makeApiCall<undefined, IAllBillsRes>();

    if (response?.success) {
      setUpcomingBills(response.upcomingBills);
    }

    if (!response?.success && response?.message) {
      showToast('error', response.message);

      setUpcomingBills(undefined);
    }
    if (error) {
      showToast('error', error.message);
      setUpcomingBills(undefined);
    }
  };

  useFocusEffect(
    useCallback(() => {
        getUpcomingBills();
    }, [filterState]),
  );

  return {upcomingBills, getUpcomingBills, isUpcomingBillsLoading};
};

export default useGetUpcomingBills;
