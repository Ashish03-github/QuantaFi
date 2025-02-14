import {View, Text} from 'react-native';
import React from 'react';
import useApi from './useApi';
import {ISaveBudgetReq, IRegisterAccountRes} from './index.type';
import useToast from './useToast';

const useSaveBudget = () => {
  const {loading: saveBudgetLoading, makeApiCall} = useApi({
    url: '/auth/budgets',
    method: 'POST',
  });
  const {showToast} = useToast();

  const saveBudget = async (formData: ISaveBudgetReq) => {
    const {response, error} = await makeApiCall<
      ISaveBudgetReq,
      IRegisterAccountRes
    >(formData);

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
  return {saveBudgetLoading, saveBudget};
};

export default useSaveBudget;
