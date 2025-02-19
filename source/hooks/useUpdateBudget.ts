import {View, Text} from 'react-native';
import React, {useCallback} from 'react';
import useApi from './useApi';
import {ISaveBudgetReq, IRegisterAccountRes} from './index.type';
import useToast from './useToast';
import {useFocusEffect} from '@react-navigation/native';

const useUpdateBudget = ({budgetId}: {budgetId: string}) => {
  const {loading: getBudgetLoading, makeApiCall} = useApi({
    url: `/auth/api/auth/budgets/${budgetId}`,
    method: 'POST',
  });
  const {showToast} = useToast();

  const getBudget = async (formData: ISaveBudgetReq) => {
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

  useFocusEffect(
    useCallback(() => {
      getBudget({
        period: 'Monthly',
        month: 'February',
        year: 2025,
      });
      console.log('called');
    }, []),
  );
  return {getBudgetLoading, getBudget};
};

export default useUpdateBudget;
