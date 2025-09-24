import { View, Text } from 'react-native'
import React from 'react'
import { useGetBudgetSummary, useGetBudgetVsExpenses, useGetDebtStatus, useGetNextUpcomingBills, useGetProfileInfo, useGetRecentExpenses } from '../../hooks';

const useHomeScreenController = () => {
    const { isProfileLoading } = useGetProfileInfo();
    const { isDebtStatusLoading } = useGetDebtStatus();
    const { isBudgetSummaryLoading } = useGetBudgetSummary();
    const { isComingBillLoading } = useGetNextUpcomingBills();
    const { isRecentExpenseLoading } = useGetRecentExpenses();
    const { isBudgetVsExpensesLoading } = useGetBudgetVsExpenses();

    const isLoading = React.useMemo(() => {
        return (
            isProfileLoading ||
            isBudgetVsExpensesLoading ||
            isBudgetSummaryLoading ||
            isDebtStatusLoading ||
            isComingBillLoading ||
            isRecentExpenseLoading
        );
    }, [
        isProfileLoading,
        isBudgetVsExpensesLoading,
        isBudgetSummaryLoading,
        isDebtStatusLoading,
        isComingBillLoading,
        isRecentExpenseLoading,
    ]);

    return {
        isLoading
    }
}

export default useHomeScreenController