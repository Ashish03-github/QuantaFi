import { View, Text } from 'react-native'
import React, { useCallback } from 'react'
import { useFocusEffect } from '@react-navigation/native';
import useToast from './useToast';
import useApi from './useApi';
import { ICategoriesRes } from './index.type';


interface IGoalsData {
  "_id":string,
  "name": string,
  "targetAmount":  number,
  "currentAmount": number
}

interface IGoalsHistoryRes{
  "success":boolean,
  "goals": IGoalsData
}

const useGetGoalsHistory = (status:string = "in-progress") => {
    const [goalsHistory, setGoalsHistory] = React.useState<IGoalsData>();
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
        setGoalsHistory(undefined);
      }

      if (error) {
        showToast('error', error.message);
        setGoalsHistory(undefined);
      }
    };
  
    useFocusEffect(
      useCallback(() => {
        getGoalsHistory();
      }, []),
    );
  
    return {isGoalsHistoryLoading, getGoalsHistory, goalsHistory};
}

export default useGetGoalsHistory