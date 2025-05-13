import {View, Text} from 'react-native';
import React, {useCallback} from 'react';
import useApi from './useApi';
import {ISaveBudgetReq, IRegisterAccountRes} from './index.type';
import useToast from './useToast';
import {useFocusEffect} from '@react-navigation/native';

interface IGoalProgress{
    amount:number
}

interface IGoalProgressRes{
    success: boolean;
    message: string;
    goal: IGoalProgress;
};

const useGoalProgress = (id?: string) => {
  const {loading: updateGoalProgressLoading, makeApiCall} = useApi({
    url: `/auth/savings-goals/${id}/progress`,
    method: 'PUT',
  });
  const {showToast} = useToast();

  const updateGoalProgress = async (formData:IGoalProgress ) => {
    const {response, error} = await makeApiCall<
        IGoalProgress,
      IGoalProgressRes
    >(formData);


    // console.log("update goal progress ==>",response)

    if (response?.success) {
      showToast('success', response.message);
      return response;
    }

    if (!response?.success && response?.message) {
      showToast('error', response.message);

      return response;
    }
    if (error) {
      showToast('error', error.message);
    }
  };

  return {updateGoalProgressLoading, updateGoalProgress};
};

export default useGoalProgress;
