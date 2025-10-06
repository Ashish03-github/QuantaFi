import React, { useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import {
  useBudgetSummaryTable,
  useDeleteBudget,
  useGetCategory,
  useGetOrSaveBudget,
  useUpdateBudget,
} from '../hooks';
import { useGetExpensesAgainstBudget } from '../../Expenses/hooks';
import { ISaveBudgetReq, ISaveBudgetRes, IDeleteBudget, BottomSheetType } from '../types';
import { getMonthIndex, getMonthName } from '../../../utils/datetime';
import CrashReporter from '../../../utils/crashlytics/CrashReporter';
import analyticsService from '../../../utils/analytics';

interface ICategory {
  label: string;
  value: string;
}

interface IBudgetItem {
  _id?: string;
  category: string;
  budget: string;
}

interface ICustomCategoryName {
  value: string;
  error: string;
}

interface IFilterDates {
  startDate: string;
  endDate: string;
}

export const useBudgetController = () => {
  const [currentBudget, setCurrentBudget] = React.useState<'Monthly' | 'Yearly'>('Monthly');
  const date = new Date();
  const [currentMonth, setCurrentMonth] = React.useState<string>(
    getMonthName(date.getMonth()),
  );
  const [currentYear, setCurrentYear] = React.useState<number>(
    date.getFullYear(),
  );
  const [currentButtomSheet, setCurrentBottomSheet] = React.useState<BottomSheetType>('');
  const [activeCategories, setActiveCategories] = React.useState<ICategory[]>([]);
  const [customCategoryName, setCustomCategoryName] = React.useState<ICustomCategoryName>({
    value: '',
    error: '',
  });
  const [currentBudgetItem, setCurrentBudgetItem] = React.useState<IBudgetItem>({
    category: '',
    budget: '',
  });
  const [filterDates, setfilterDates] = React.useState<IFilterDates>({
    startDate: '',
    endDate: '',
  });
  const [deletableBudget, setDeletableBudget] = React.useState<IDeleteBudget>({
    budgetId: '',
    categoryId: '',
    text: '',
  });

  // Hooks
  const { getCategoriesLoading, getCategories, categories } = useGetCategory();
  const { getOrSaveBudgetLoading, getOrSaveBudget, budgetData } =
    useGetOrSaveBudget({ noToast: true });
  const { updateBudgetLoading, updateBudget, setOldBudgetDetailsForAnalytics } =
    useUpdateBudget({
      budgetId: budgetData?.budget._id,
    });
  const { getChartDataLoading, getChartData, chartData } =
    useGetExpensesAgainstBudget(filterDates);
  const { getSummaryTableLoading, getSummaryTable, summaryTableDataFormatted } =
    useBudgetSummaryTable();
  const { isDeletingInProgress, deleteBudget, setBudgetDetailsForAnalytics } =
    useDeleteBudget({
      budgetId: deletableBudget.budgetId,
      categoryId: deletableBudget.categoryId,
    });

  // Effects
  React.useEffect(() => {
    CrashReporter.logEvent('BudgetTrackingScreen Opened', {
      budgetType: currentBudget,
      month: currentMonth,
      year: currentYear,
    });
  }, []);

  React.useEffect(() => {
    let tempCat: ICategory[] = [];
    if (categories?.categories.length) {
      categories.categories.forEach(cat =>
        tempCat.push({ label: cat, value: cat }),
      );
      tempCat.push({ label: 'Add New +', value: 'addNew' });

      if (budgetData?.budget.categories.length) {
        budgetData?.budget.categories.forEach(category => {
          tempCat = tempCat.filter(item => item.value !== category.name);
        });
      }
      setActiveCategories(tempCat);
    }
  }, [categories, budgetData]);

  useFocusEffect(
    useCallback(() => {
      const formData: ISaveBudgetReq = {
        period: currentBudget,
        month: currentMonth,
        year: currentYear,
      };
      getOrSaveBudget(formData);
    }, [currentBudget, currentMonth, currentYear]),
  );

  // Handlers
  const handleCloseAddEditBottomSheet = () => {
    setCurrentBottomSheet('');
    setCurrentBudgetItem({ category: '', budget: '' });
    setCustomCategoryName({ value: '', error: '' });
    CrashReporter.logEvent('BottomSheet Closed');
  };

  const handleSaveBudget = async () => {
    if (currentBudgetItem.category === 'addNew' && !customCategoryName.value) {
      setCustomCategoryName(prevVal => ({
        ...prevVal,
        error: 'Please enter category name',
      }));
    } else {
      try {
        CrashReporter.logEvent('SaveBudget Attempted', {
          category: currentBudgetItem.category,
          budget: currentBudgetItem.budget,
        });
        let totalBudget = 0;
        const budCat = budgetData?.budget.categories.length
          ? budgetData.budget.categories
          : [];
        let budgetCategories: ISaveBudgetRes['budget']['categories'] = [];

        if (currentBudgetItem._id) {
          budCat.forEach(cat => {
            if (cat._id === currentBudgetItem._id) {
              cat.name =
                currentBudgetItem.category === 'addNew'
                  ? customCategoryName.value
                  : currentBudgetItem.category;
              cat.budgetedAmount = Number(currentBudgetItem.budget);
            }
          });
          budgetCategories = budCat;
          budCat.forEach(item => (totalBudget += Number(item.budgetedAmount)));
        } else {
          budgetCategories = [
            ...budCat,
            {
              name:
                currentBudgetItem.category === 'addNew'
                  ? customCategoryName.value
                  : currentBudgetItem.category,
              budgetedAmount: Number(currentBudgetItem.budget),
              actualSpent: 0,
            },
          ];
          budgetCategories.forEach(
            item => (totalBudget += Number(item.budgetedAmount)),
          );
        }

        const formData = {
          period: currentBudget,
          month: currentMonth,
          year: currentYear,
          totalBudget,
          categories: budgetCategories,
        };
        const data = await updateBudget(formData);

        if (data?.success) {
          await getOrSaveBudget({
            period: currentBudget,
            month: currentMonth,
            year: currentYear,
          });
          await getChartData();
          await getSummaryTable();
          handleCloseAddEditBottomSheet();
          if (currentBudgetItem.category === 'addNew') {
            await getCategories();
          }

          // Log analytics for budget creation/update
          if (currentBudgetItem._id) {
            CrashReporter.logEvent('SaveBudget Success', {
              category: currentBudgetItem.category,
              budget: currentBudgetItem.budget,
              type: 'edit',
            });
          } else {
            const categoryName =
              currentBudgetItem.category === 'addNew'
                ? customCategoryName.value
                : currentBudgetItem.category;

            if (budgetData?.budget._id) {
              analyticsService.logBudgetCreated(
                budgetData.budget._id,
                categoryName,
                Number(currentBudgetItem.budget),
                currentBudget,
              );
            }

            CrashReporter.logEvent('SaveBudget Success', {
              category: categoryName,
              budget: currentBudgetItem.budget,
              type: 'create',
            });
          }
        }
      } catch (error) {
        CrashReporter.logEvent('SaveBudget Failed', {
          reason: `SaveBudget Failed - ${error}`,
        });
      }
    }
  };

  const handleDelete = ({ budgetId, categoryId, text }: IDeleteBudget) => {
    setCurrentBottomSheet('delete');
    setDeletableBudget({ budgetId, categoryId, text });

    const budgetItem = budgetData?.budget.categories.find(
      cat => cat._id === categoryId,
    );
    if (budgetItem) {
      setBudgetDetailsForAnalytics({
        category: budgetItem.name,
        amount: budgetItem.budgetedAmount,
        period: currentBudget,
      });
    }

    CrashReporter.logEvent('DeleteBudget Opened', { budgetId, categoryId, text });
  };

  const deleteSelectedBudget = async () => {
    try {
      CrashReporter.logEvent('DeleteBudget Attempted', {
        budgetId: deletableBudget.budgetId,
        categoryId: deletableBudget.categoryId,
      });
      const { response } = await deleteBudget();
      if (response?.success) {
        await getOrSaveBudget({
          period: currentBudget,
          month: currentMonth,
          year: currentYear,
        });
        await getChartData();
        await getSummaryTable();
        setDeletableBudget({ budgetId: '', categoryId: '', text: '' });
        setCurrentBottomSheet('');
        CrashReporter.logEvent('DeleteBudget Success');
      }
    } catch (error) {
      CrashReporter.logEvent('DeleteBudget Failed', {
        reason: `DeleteBudget Failed ${error}`,
      });
    }
  };

  const handleNext = () => {
    if (currentBudget === 'Monthly') {
      const monInd = getMonthIndex(currentMonth);
      if (monInd === 11) {
        setCurrentMonth(getMonthName(0));
        setCurrentYear(prev => prev + 1);
      } else {
        setCurrentMonth(getMonthName(monInd + 1));
      }
    } else {
      setCurrentYear(prev => prev + 1);
    }
    CrashReporter.logEvent('Month/Year Navigated Next', {
      currentMonth,
      currentYear,
    });
  };

  const handlePrevious = () => {
    if (currentBudget === 'Monthly') {
      const monInd = getMonthIndex(currentMonth);
      if (monInd === 0) {
        setCurrentMonth(getMonthName(11));
        setCurrentYear(prev => prev - 1);
      } else {
        setCurrentMonth(getMonthName(monInd - 1));
      }
    } else {
      setCurrentYear(prev => prev - 1);
    }
    CrashReporter.logEvent('Month/Year Navigated Previous', {
      currentMonth,
      currentYear,
    });
  };

  const handleEdit = (item: any) => {
    setCurrentBottomSheet('addEdit');
    setCurrentBudgetItem({
      _id: item._id,
      category: item.name,
      budget: item.budgetedAmount.toString(),
    });

    setOldBudgetDetailsForAnalytics({
      category: item.name,
      amount: item.budgetedAmount,
      period: currentBudget,
    });

    CrashReporter.logEvent('BottomSheet Opened', {
      type: 'edit',
      category: item.name,
    });
  };

  const shouldShowAddBtn = React.useMemo(() => {
    if (currentBudget !== 'Monthly') {
      return false;
    }
    const selectedMonthIndex = getMonthIndex(currentMonth);
    const today = new Date();
    const currentMonthIndex = today.getMonth();
    const currentYearValue = today.getFullYear();
    return (
      currentYear > currentYearValue ||
      (currentYear === currentYearValue &&
        selectedMonthIndex >= currentMonthIndex)
    );
  }, [currentBudget, currentMonth, currentYear]);

  return {
    // State
    currentBudget,
    setCurrentBudget,
    currentMonth,
    setCurrentMonth,
    currentYear,
    setCurrentYear,
    currentButtomSheet,
    setCurrentBottomSheet,
    activeCategories,
    customCategoryName,
    setCustomCategoryName,
    currentBudgetItem,
    setCurrentBudgetItem,
    filterDates,
    setfilterDates,
    deletableBudget,
    shouldShowAddBtn,

    // Data
    budgetData,
    chartData,
    summaryTableDataFormatted,
    categories,

    // Loading states
    getCategoriesLoading,
    getOrSaveBudgetLoading,
    updateBudgetLoading,
    getChartDataLoading,
    getSummaryTableLoading,
    isDeletingInProgress,

    // Handlers
    handleCloseAddEditBottomSheet,
    handleSaveBudget,
    handleDelete,
    deleteSelectedBudget,
    handleNext,
    handlePrevious,
    handleEdit,

    // Functions
    getOrSaveBudget,
    getChartData,
    getSummaryTable,
    getCategories,
  };
};
