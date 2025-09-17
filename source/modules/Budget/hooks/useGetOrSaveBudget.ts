import {View, Text} from 'react-native';
import React from 'react';
import useApi from '../../../hooks/useApi';
import {ISaveBudgetReq, ISaveBudgetRes} from '../types';
import useToast from '../../../hooks/useToast';
import analyticsService from '../../../utils/analytics';

const useGetOrSaveBudget = ({noToast}: {noToast?: boolean}) => {
  const [budgetData, setBudgetData] = React.useState<ISaveBudgetRes>();
  const {loading: getOrSaveBudgetLoading, makeApiCall} = useApi({
    url: '/auth/budget/createOrFetchBudget',
    method: 'POST',
  });
  const {showToast} = useToast();

  const getOrSaveBudget = async (formData: ISaveBudgetReq) => {
    const {response, error} = await makeApiCall<ISaveBudgetReq, ISaveBudgetRes>(
      formData,
    );

    if (response?.success) {
      noToast ? null : showToast('success', response.message);
      setBudgetData(response);

      // Note: We don't log analytics here because this hook is used for both fetching and creating
      // Analytics for budget creation should be handled in the specific creation flows
      // Analytics for budget editing is handled in useUpdateBudget hook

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
  return {getOrSaveBudgetLoading, getOrSaveBudget, budgetData};
};

export default useGetOrSaveBudget;
