import React from 'react';
import { ExpenseFormData, ExpenseFilterData } from '../types';
import {
  useGetExpenses,
  useGetExpensesCategories,
  useGetExpenseHistory,
  useGetExpensesChart,
  useSaveExpense,
  useDeleteExpenses,
} from '../hooks';

interface UseExpensesControllerProps {
  currentExpenseType: 'monthly' | 'yearly';
  currentMonth: string;
  currentYear: number;
  currentExpenseItem: ExpenseFormData;
  filterDates: ExpenseFilterData;
  selectedCategory: string;
  selectedRange: string;
}

export const useExpensesController = ({
  currentExpenseType,
  currentMonth,
  currentYear,
  currentExpenseItem,
  filterDates,
  selectedCategory,
  selectedRange,
}: UseExpensesControllerProps) => {
  // Hooks
  const { getExpensesLoading, getExpenses, expenses } = useGetExpenses({
    type: currentExpenseType,
    month: currentMonth,
    year: currentYear,
  });

  const { getExpenseCategoriesLoading, expenseCategories } = useGetExpensesCategories({
    month: currentMonth ? new Date(`${currentMonth} 1, ${currentYear}`).getMonth() + 1 : undefined,
    year: currentYear,
  });

  const { getChartDataLoading, getChartData, chartData } = useGetExpensesChart(filterDates);

  const { getExpensesHistoryLoading, getExpensesHistory, expensesHistory, summaryTableDataFormatted } = useGetExpenseHistory(
    selectedCategory === 'All' ? 'groceries' : selectedCategory,
    filterDates.startDate,
    filterDates.endDate,
  );

  const {
    getOrSaveExpenseLoading,
    saveExpense,
    setOldExpenseDetailsForAnalytics,
  } = useSaveExpense({
    id: currentExpenseItem._id,
  });

  const { isDeletingInProgress, deleteExpense, setExpenseDetailsForAnalytics } = useDeleteExpenses('');

  // Computed values
  const activeCategories = React.useMemo(() => {
    return expenseCategories.map(cat => ({
      label: cat,
      value: cat,
    }));
  }, [expenseCategories]);

  const formattedCategories = React.useMemo(() => {
    let tempCategories = expenseCategories.map(cat => ({
      label: cat,
      value: cat,
    }));

    return expenseCategories.length > 0
      ? [{ label: 'All', value: 'all' }, ...tempCategories]
      : [];
  }, [expenseCategories]);

  const activeRanges = [
    { label: 'Last 30 days', value: '30days' },
    { label: 'Last 6 months', value: '6months' },
    { label: 'Last 1 year', value: '1year' },
  ];

  return {
    // Data
    expenses,
    expenseCategories,
    chartData,
    expensesHistory,
    summaryTableDataFormatted,
    activeCategories,
    formattedCategories,
    activeRanges,

    // Loading states
    getExpensesLoading,
    getExpenseCategoriesLoading,
    getChartDataLoading,
    getExpensesHistoryLoading,
    getOrSaveExpenseLoading,
    isDeletingInProgress,

    // Actions
    getExpenses,
    getExpensesHistory,
    getChartData,
    saveExpense,
    deleteExpense,
    setOldExpenseDetailsForAnalytics,
    setExpenseDetailsForAnalytics,
  };
};
