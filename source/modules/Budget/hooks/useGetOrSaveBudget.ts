import { View, Text } from 'react-native';
import React from 'react';
import useApi from '../../../hooks/useApi';
import { ISaveBudgetReq, ISaveBudgetRes } from '../types';
import useToast from '../../../hooks/useToast';
import analyticsService from '../../../utils/analytics';

const useGetOrSaveBudget = ({ noToast }: { noToast?: boolean }) => {
  const [budgetData, setBudgetData] = React.useState<ISaveBudgetRes>();
  const { loading: getOrSaveBudgetLoading, makeApiCall } = useApi({
    url: '/auth/budget/createOrFetchBudget',
    method: 'POST',
  });
  const { showToast } = useToast();

  const getOrSaveBudget = async (formData: ISaveBudgetReq) => {
    const { response, error } = await makeApiCall<ISaveBudgetReq, ISaveBudgetRes>(
      formData,
    );

    if (response?.success) {
      noToast ? null : showToast('success', response.message);
      setBudgetData(response);
      return response;
    }

    if (!response?.success && response?.message) {
      noToast ? null : showToast('error', response.message);
      setBudgetData(undefined);
      return response;
    }
    if (error) {
      noToast ? null : showToast('error', error.message);
      setBudgetData(undefined);
    }
  };
  return { getOrSaveBudgetLoading, getOrSaveBudget, budgetData };
};

export default useGetOrSaveBudget;
