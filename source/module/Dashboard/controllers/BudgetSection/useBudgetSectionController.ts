import React from "react";
import useDashboardStyle from "../../styles/useDashboardStyle";
import { useGetBudgetSummary } from "../../hooks";

const useBudgetSectionController = () => {
    const currentMonth = new Date().toLocaleString('default', { month: 'long' });
    const [selectedMonth, setSelectedMonth] = React.useState<string>(currentMonth);
    const { budgetSummary, getBudgetSummary, isBudgetSummaryLoading } =
        useGetBudgetSummary(selectedMonth);

    const months = React.useMemo(() => {
        return Array.from({ length: 12 }, (_, i) => {
            const month = new Date(0, i).toLocaleString('default', { month: 'long' });
            return { label: month, value: month };
        });
    }, []);

    return {
        months,
        currentMonth,
        selectedMonth,
        setSelectedMonth,
        budgetSummary,
        getBudgetSummary,
        isBudgetSummaryLoading,
    }
}

export default useBudgetSectionController