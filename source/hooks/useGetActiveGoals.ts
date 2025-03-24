import {View, Text} from 'react-native';
import React, {useCallback} from 'react';
import useApi from './useApi';
import {IAllBillsRes } from './index.type';
import useToast from './useToast';
import {useFocusEffect} from '@react-navigation/native';
import { IActiveGoals, IActiveGoalsRes } from './index.type';
import useGoalsStore from '../zustang/store/goalStore';


const useGetActiveGoals = () => {
  const [activeGoals, setActiveGoals] = React.useState<IActiveGoals[]>([]);
  const {loading:isActiveGoalsLoading , makeApiCall} = useApi({
    url: '/auth/savings-goals/active',
    method: 'GET',
  });
  const {showToast} = useToast();
  // const { setRefreshGoals} = useGoalsStore()
  // setRefreshGoals(isActiveGoalsLoading)


  const getActiveGoals = async () => {
    const {response, error} = await makeApiCall<[], IActiveGoalsRes>();

    if (response?.success) {
        setActiveGoals(response.goals);
    }

    if (!response?.success && response?.message) {
      showToast('error', response.message);

      setActiveGoals([]);
    }
    if (error) {
      showToast('error', error?.message);
      setActiveGoals([]);
    }
  };

  useFocusEffect(
    useCallback(() => {
        getActiveGoals();
    }, []),
  );

  return {activeGoals,getActiveGoals , isActiveGoalsLoading};
};


// 

export default useGetActiveGoals;
