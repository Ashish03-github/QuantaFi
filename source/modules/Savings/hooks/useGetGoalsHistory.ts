import React, { useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import useToast from '../../../hooks/useToast';
import useApi from '../../../hooks/useApi';
import { IGoalsData } from '../types';

interface IGoalsHistoryRes{
  'success':boolean,
  'goals': IGoalsData
}

const useGetGoalsHistory = (status:string = 'in-progress') => {
    const [goalsHistory, setGoalsHistory] = React.useState<IGoalsData[]>([]);
    const {loading: isGoalsHistoryLoading, makeApiCall} = useApi({
      url: `/auth/savings-goals/status?status=${status}`,
      method: 'GET',
    });
    const {showToast} = useToast();

    const getGoalsHistory = async () => {
      const {response, error} = await makeApiCall<undefined, IGoalsHistoryRes>();
      if (response?.success) {
        setGoalsHistory(response.goals);
      }

      if (!response?.success) {
        setGoalsHistory([]);
      }

      if (error) {
        showToast('error', error.message);
        setGoalsHistory([]);
      }
    };

    useFocusEffect(
      useCallback(() => {
        getGoalsHistory();
      }, []),
    );

    return {isGoalsHistoryLoading, getGoalsHistory, goalsHistory};
};

export default useGetGoalsHistory;
