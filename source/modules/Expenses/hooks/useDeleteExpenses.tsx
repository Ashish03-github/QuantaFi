import { View, Text } from 'react-native';
import React from 'react';
import useApi from '../../../hooks/useApi';
import useToast from '../../../hooks/useToast';
import analyticsService from '../../../utils/analytics';


interface IDeleteGoalRes{
  message:string;
  success:boolean;
}

const useDeleteExpenses = (expenseId:string) => {
  const { loading:isDeletingInProgress, makeApiCall } = useApi({
    url:`/auth/expense/${expenseId}`,
    method:'DELETE',
  });
    const { showToast } = useToast();

    // Store expense details for analytics when deleting
    const [expenseDetails, setExpenseDetails] = React.useState<{
      category: string;
      amount: number;
      date: string;
    } | null>(null);

    const deleteExpense = async () =>{
      const { response, error } = await makeApiCall<undefined, IDeleteGoalRes>();

      if (response?.success) {
        showToast('success', response.message);

        // Log analytics for expense deletion
        if (expenseDetails) {
          analyticsService.logExpenseDeleted(
            expenseId,
            expenseDetails.category,
            expenseDetails.amount,
            expenseDetails.date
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

    // Method to set expense details for analytics when deleting
    const setExpenseDetailsForAnalytics = React.useCallback(
      (details: {
        category: string;
        amount: number;
        date: string;
      }) => {
        setExpenseDetails(details);
      },
      [],
    );

    return { deleteExpense, isDeletingInProgress, setExpenseDetailsForAnalytics };
};

export default useDeleteExpenses;
