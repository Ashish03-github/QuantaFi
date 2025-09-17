import {View, Text} from 'react-native';
import React, {useCallback} from 'react';
import useApi from '../../../hooks/useApi';
import {IAllBillsRes, IBills, ICategoriesRes} from '../types';
import useToast from '../../../hooks/useToast';
import {useFocusEffect} from '@react-navigation/native';

const useGetAllBills = () => {
  const [allBills, setAllBills] = React.useState<IBills[]>();
  const {loading: isAllBillsLoading, makeApiCall} = useApi({
    url: '/auth/bills',
    method: 'GET',
  });
  const {showToast} = useToast();

  const getAllBills = async () => {
    const {response, error} = await makeApiCall<undefined, IAllBillsRes>();

    // console.log(response, error);

    if (response?.success) {
        setAllBills(response.upcomingBills);
    }

    if (!response?.success && response?.message) {
      showToast('error', response.message);

      setAllBills(undefined);
    }
    if (error) {
      showToast('error', error.message);
      setAllBills(undefined);
    }
  };

  useFocusEffect(
    useCallback(() => {
        getAllBills();
    }, []),
  );

  return {allBills, getAllBills, isAllBillsLoading};
};

export default useGetAllBills;
