import { View, Text } from 'react-native';
import React, { useCallback } from 'react';
import useApi from './useApi';
import useToast from './useToast';
import { useFocusEffect } from '@react-navigation/native';
import { IDeleteBudgetResponse } from './index.type';
import analyticsService from '../utils/analytics';


interface IDeleteGoalRes{
  message:string;
  success:boolean;
}

interface IDeleteBudget {
  budgetId:string,
  categoryId:string
}


const useDeleteBudget = ({
    budgetId,
    categoryId,
}:IDeleteBudget) => {
  // console.log({budgetId,categoryId})
  const { loading:isDeletingInProgress, makeApiCall } = useApi({
    url:`/auth/budgets/${budgetId}/categories/${categoryId}`,
    method:'DELETE',
  });
    const { showToast } = useToast();

    // Store budget details for analytics when deleting
    const [budgetDetailsForAnalytics, setBudgetDetailsForAnalyticsState] = React.useState<{
      category: string;
      amount: number;
      period: string;
    } | null>(null);

    const deleteBudget = async (id:string = '') =>{
      const { response, error } = await makeApiCall<undefined, IDeleteBudgetResponse>();

      if (response?.success) {
        showToast('success', response.message);

        // Log analytics for budget deletion
        if (budgetDetailsForAnalytics) {
          analyticsService.logBudgetDeleted(
            budgetId,
            budgetDetailsForAnalytics.category,
            budgetDetailsForAnalytics.amount,
            budgetDetailsForAnalytics.period
          );
        }
      }

      if (!response?.success && response?.message) {
        showToast('error', response.message);
      }

      if (error) {
        showToast('error', error.message);
      }

        return { response, isDeletingInProgress };
    };

    // Method to set budget details for analytics when deleting
    const setBudgetDetailsForAnalytics = useCallback(
      (details: {
        category: string;
        amount: number;
        period: string;
      }) => {
        setBudgetDetailsForAnalyticsState(details);
      },
      [],
    );

    return { deleteBudget, isDeletingInProgress, setBudgetDetailsForAnalytics };
};

export default useDeleteBudget;
