import {View, Text} from 'react-native';
import React from 'react';
import useApi from './useApi';
import {ISaveBudgetReq, IRegisterAccountRes} from './index.type';
import useToast from './useToast';

const useGetOrSaveBudget = ({noToast}: {noToast?: boolean}) => {
  const {loading: getOrSaveBudgetLoading, makeApiCall} = useApi({
    url: '/auth/budget/createOrFetchBudget',
    method: 'POST',
  });
  const {showToast} = useToast();

  const getOrSaveBudget = async (formData: ISaveBudgetReq) => {
    const {response, error} = await makeApiCall<
      ISaveBudgetReq,
      IRegisterAccountRes
    >(formData);

    if (response?.success) {
      noToast ? null : showToast('success', response.message);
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
  return {getOrSaveBudgetLoading, getOrSaveBudget};
};

export default useGetOrSaveBudget;
