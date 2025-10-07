import React from 'react';
import { useGetBudgetSummary, useGetBudgetVsExpenses, useGetDebtStatus, useGetNextUpcomingBills, useGetRecentExpenses } from '../hooks';
import { useGetProfileInfo } from '../../Profile/hooks';
import usePlaidLinkController from '../../Plaid/controllers/usePlaidLinkController';

const useHomeScreenController = () => {
    const { isProfileLoading } = useGetProfileInfo();
    const { isDebtStatusLoading } = useGetDebtStatus();
    const { isBudgetSummaryLoading } = useGetBudgetSummary();
    const { isComingBillLoading } = useGetNextUpcomingBills();
    const { isRecentExpenseLoading } = useGetRecentExpenses();
    const { isBudgetVsExpensesLoading } = useGetBudgetVsExpenses();
    const { linkBankAccount, isLoading: isPlaidControllerLoading } =
        usePlaidLinkController();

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
        isLoading,
        linkBankAccount,
        isPlaidControllerLoading
    };
};

export default useHomeScreenController;
