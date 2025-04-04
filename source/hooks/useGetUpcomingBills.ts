import {View, Text} from 'react-native';
import React, {useCallback} from 'react';
import useApi from './useApi';
import {IAllBillsRes, IBills, ICategoriesRes} from './index.type';
import useToast from './useToast';
import {useFocusEffect} from '@react-navigation/native';
import { IfilterState } from '../screens/BillScreen';

const useGetUpcomingBills = (filterState:IfilterState) => {
  const [upcomingBills, setUpcomingBills] = React.useState<IBills[] | undefined>([]);

  const {loading: isUpcomingBillsLoading, makeApiCall} = useApi({
    url: `/auth/bills?page=1&limit=10&category=${filterState.category}&status=${filterState.status}&recurrence=${filterState.recurrence}&startDate=${filterState.startDate}&endDate=${filterState.endDate}&sortBy=dueDate&order=${filterState.sortOrder}`,
    method: 'GET',
  });

  const {showToast} = useToast();

  const getUpcomingBills = async () => {
    const {response, error} = await makeApiCall<undefined, IAllBillsRes>();
    // console.log(response, error);

    if (response?.success) {
      setUpcomingBills(response.bills);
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
