import { View, Text } from 'react-native';
import React, { useCallback } from 'react';
import useApi from '../../../hooks/useApi';
import { ISaveBudgetReq } from '../types';
import useToast from '../../../hooks/useToast';
import { useFocusEffect } from '@react-navigation/native';
import analyticsService from '../../../utils/analytics';
import { IRegisterAccountRes } from '../../Auth/types';

const useUpdateBudget = ({ budgetId }: { budgetId?: string }) => {
  const { loading: updateBudgetLoading, makeApiCall } = useApi({
    url: `/auth/budgets/${budgetId}`,
    method: 'PUT',
  });
  const { showToast } = useToast();

  const [oldBudgetDetails, setOldBudgetDetails] = React.useState<{
    category: string;
    amount: number;
    period: string;
  } | null>(null);

  const updateBudget = async (formData: ISaveBudgetReq) => {
    console.log('Updating budget with data api:', formData);
    const { response, error } = await makeApiCall<
      ISaveBudgetReq,
      IRegisterAccountRes
    >(formData);

    console.log('Update Budget API response:', response, 'error:', error);

    if (response?.success) {
      showToast('success', response.message);
      // Log analytics for budget update
      if (oldBudgetDetails) {
        const updatedCategory = formData.categories?.find(cat =>
          cat.name === oldBudgetDetails.category
        );

        if (updatedCategory) {
          analyticsService.logBudgetEdited(
            budgetId || 'unknown',
            updatedCategory.name,
            updatedCategory.budgetedAmount,
            formData.period,
            oldBudgetDetails.category,
            oldBudgetDetails.amount
          );
        }
      }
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

  // Method to set old budget details for analytics when editing
  const setOldBudgetDetailsForAnalytics = useCallback(
    (details: {
      category: string;
      amount: number;
      period: string;
    }) => {
      setOldBudgetDetails(details);
    },
    [],
  );

  return { updateBudgetLoading, updateBudget, setOldBudgetDetailsForAnalytics };
};

export default useUpdateBudget;
