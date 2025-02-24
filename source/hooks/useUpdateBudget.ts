import {View, Text} from 'react-native';
import React, {useCallback} from 'react';
import useApi from './useApi';
import {ISaveBudgetReq, IRegisterAccountRes} from './index.type';
import useToast from './useToast';
import {useFocusEffect} from '@react-navigation/native';

const useUpdateBudget = ({budgetId}: {budgetId?: string}) => {
  const {loading: updateBudgetLoading, makeApiCall} = useApi({
    url: `/auth/budgets/${budgetId}`,
    method: 'PUT',
  });
  const {showToast} = useToast();

  const updateBudget = async (formData: ISaveBudgetReq) => {
    const {response, error} = await makeApiCall<
      ISaveBudgetReq,
      IRegisterAccountRes
    >(formData);
    console.log(response, error);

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

  return {updateBudgetLoading, updateBudget};
};

export default useUpdateBudget;
