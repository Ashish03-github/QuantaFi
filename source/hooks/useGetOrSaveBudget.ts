import {View, Text} from 'react-native';
import React from 'react';
import useApi from './useApi';
import {ISaveBudgetReq, ISaveBudgetRes} from './index.type';
import useToast from './useToast';
import analyticsService from '../utils/analytics';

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

      // Log analytics for budget creation if this is a new budget
      if (response.budget && response.budget.categories && response.budget.categories.length > 0) {
        // Log each category as a separate budget creation event
        response.budget.categories.forEach(category => {
          analyticsService.logBudgetCreated(
            response.budget._id || 'unknown',
            category.name,
            category.budgetedAmount,
            formData.period
          );
        });
      }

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
