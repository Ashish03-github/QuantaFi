import React, { useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import {
  useBudgetSummaryTable,
  useDeleteBudget,
  useGetCategory,
  useGetOrSaveBudget,
  useUpdateBudget,
  useGetBudgetChartData,
  useGetBudgetComparisonData,
} from '../hooks';
import { useGetExpensesAgainstBudget, useSaveExpense } from '../../Expenses/hooks';
import { ISaveExpensesReq } from '../../Expenses/types';
import {
  ISaveBudgetReq,
  ISaveBudgetRes,
  IDeleteBudget,
  BottomSheetType,
  IReasonForUpdate,
} from '../types';
import {
  CategoryTransaction,
  CategoryTransactionsDetails,
} from '../components/CategoryTransactionsSheet';
import { getMonthIndex, getMonthName, monthToIndex } from '../../../utils/datetime';
import CrashReporter from '../../../utils/crashlytics/CrashReporter';
import analyticsService from '../../../utils/analytics';
import { Vibration } from 'react-native';

interface ICategory {
  label: string;
  value: string;
  reason?: string;
}

interface IBudgetItem {
  _id?: string;
  category: string;
  budget: string;
  reason?: string | null;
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
  const [allCategories, setAllCategories] = React.useState<ICategory[]>([]);
  const [customCategoryName, setCustomCategoryName] = React.useState<ICustomCategoryName>({
    value: '',
    error: '',
  });
  const [reasonForUpdate, setReasonForUpdate] = React.useState<IReasonForUpdate>({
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
  const [selectedCategoryTransactions, setSelectedCategoryTransactions] =
    React.useState<CategoryTransactionsDetails | null>(null);
  const [originalBudgetAmount, setOriginalBudgetAmount] =
    React.useState<number>(0);
  const [currentExpenseItem, setCurrentExpenseItem] = React.useState<{
    _id?: string;
    category: string;
    expense: string;
    merchant?: string;
  }>({category: '', expense: '', merchant: ''});
  const [merchantError, setMerchantError] = React.useState<string>('');
  const [originalExpenseAmount, setOriginalExpenseAmount] = React.useState<number>(0);

  // Hooks
  const { getCategoriesLoading, getCategories, categories } = useGetCategory();
  const { getOrSaveBudgetLoading, getOrSaveBudget, budgetData } =
    useGetOrSaveBudget({ noToast: true });
  const { updateBudgetLoading, updateBudget, setOldBudgetDetailsForAnalytics } =
    useUpdateBudget({
      budgetId: budgetData?.budget._id,
    });
  // console.log('BudgetTrackingScreen rendered', budgetData);
  // const { getChartDataLoading, getChartData, chartData } =
  //   useGetExpensesAgainstBudget(filterDates);
  const { getSummaryTableLoading, getSummaryTable, summaryTableDataFormatted } =
    useBudgetSummaryTable();
  const { isDeletingInProgress, deleteBudget, setBudgetDetailsForAnalytics } =
    useDeleteBudget({
      budgetId: deletableBudget.budgetId,
      categoryId: deletableBudget.categoryId,
    });
  const {
    categoryData: budgetChartData,
    getChartData,
    getChartDataLoading: getBudgetChartDataLoading,
  } = useGetBudgetChartData({ budgetId: budgetData?.budget._id });
  const {
    currentMonthData: comparisonCurrentMonthData,
    previousMonthData: comparisonPreviousMonthData,
    getComparisonData,
    getComparisonDataLoading: getComparisonDataLoading,
  } = useGetBudgetComparisonData({ budgetId: budgetData?.budget._id });
  const {
    getOrSaveExpenseLoading,
    saveExpense,
    setOldExpenseDetailsForAnalytics,
  } = useSaveExpense({
    id: currentExpenseItem._id,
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
    let allCat: ICategory[] = [];
    if (categories?.categories.length) {
      categories.categories.forEach(cat => {
        tempCat.push({ label: cat, value: cat });
        allCat.push({ label: cat, value: cat });
      });
      tempCat.push({ label: 'Add New +', value: 'addNew' });
      allCat.push({ label: 'Add New +', value: 'addNew' });

      if (budgetData?.budget.categories.length) {
        budgetData?.budget.categories.forEach(category => {
          tempCat = tempCat.filter(item => item.value !== category.name);
        });
      }
      setActiveCategories(tempCat);
      setAllCategories(allCat);
    }
  }, [categories, budgetData]);

  const isRefreshingRef = React.useRef<boolean>(false);
  const lastFocusTimeRef = React.useRef<number>(0);
  const lastBudgetIdRef = React.useRef<string | undefined>(budgetData?.budget._id);
  const lastRefreshParamsRef = React.useRef<string>('');
  const refreshAllBudgetDataRef = React.useRef<(() => Promise<void>) | null>(null);

  const refreshAllBudgetData = React.useCallback(async (forceRefresh: boolean = false) => {
    if (!forceRefresh && (isRefreshingRef.current || getOrSaveBudgetLoading || getSummaryTableLoading)) {
      return;
    }
    const refreshKey = `${currentBudget}-${currentMonth}-${currentYear}`;
    if (!forceRefresh && lastRefreshParamsRef.current === refreshKey && lastRefreshParamsRef.current !== '') {
      return;
    }

    try {
      isRefreshingRef.current = true;
      if (!forceRefresh) {
        lastRefreshParamsRef.current = refreshKey;
      }

      const formData: ISaveBudgetReq = {
        period: currentBudget,
        month: currentMonth,
        year: currentYear,
      };
      const response = await getOrSaveBudget(formData);
      const currentBudgetId = response?.budget?._id || budgetData?.budget._id;

      if (currentBudgetId) {
        await new Promise(resolve => {
          requestAnimationFrame(() => {
            requestAnimationFrame(resolve);
          });
        });
        await Promise.all([
          getChartData(currentBudgetId),
          getComparisonData(currentBudgetId),
          getSummaryTable(),
        ]);
      } else {
        await getSummaryTable();
      }
    } catch (error) {
      console.error('Error refreshing budget data:', error);
    } finally {
      isRefreshingRef.current = false;
    }
  }, [
    currentBudget,
    currentMonth,
    currentYear,
    budgetData?.budget._id,
    getOrSaveBudget,
    getChartData,
    getComparisonData,
    getSummaryTable,
  ]);

  refreshAllBudgetDataRef.current = refreshAllBudgetData;

  useFocusEffect(
    useCallback(() => {
      const now = Date.now();
      const timeSinceLastFocus = now - lastFocusTimeRef.current;
      if (timeSinceLastFocus > 1000 && refreshAllBudgetDataRef.current) {
        lastFocusTimeRef.current = now;
        refreshAllBudgetDataRef.current();
      }
    }, [currentBudget, currentMonth, currentYear]),
  );

  React.useEffect(() => {
    const currentBudgetId = budgetData?.budget._id;
    lastBudgetIdRef.current = currentBudgetId;
  }, [budgetData?.budget._id]);

  // Handlers
  const handleCloseAddEditBottomSheet = () => {
    setCurrentBottomSheet('');
    setCurrentBudgetItem({ category: '', budget: '' });
    setCustomCategoryName({ value: '', error: '' });
    setOriginalBudgetAmount(0);
    if (selectedCategoryTransactions) {
      setCurrentBottomSheet('categoryTransactions');
    }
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
          console.log('Updated budget categories:', currentBudgetItem);

          budCat.forEach(cat => {
            if (cat._id === currentBudgetItem._id) {
              cat.name =
                currentBudgetItem.category === 'addNew'
                  ? customCategoryName.value
                  : currentBudgetItem.category;
              // currentBudgetItem.reason ? (cat.reason = currentBudgetItem.reason) : null;
              cat.budgetedAmount = Number(currentBudgetItem.budget);
            }
          });
          budgetCategories = budCat.filter(item => item._id === currentBudgetItem._id);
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
          totalBudget,
          year: currentYear,
          month: currentMonth,
          period: currentBudget,
          categories: budgetCategories,
          ...(currentBudgetItem._id && { reason: currentBudgetItem.reason || '' }),
        };
        const data = await updateBudget(formData);

        if (data?.success) {
          // Reset refresh params to force refresh after update
          lastRefreshParamsRef.current = '';
          // Refresh all budget-related data after successful update (force refresh)
          await refreshAllBudgetData(true);

          if (selectedCategoryTransactions) {
            const budgetItem = budgetData?.budget.categories.find(
              cat => cat.name === selectedCategoryTransactions?.category,
            );
            if (budgetItem) {
              setSelectedCategoryTransactions({
                category: budgetItem.name,
                budgeted: budgetItem.budgetedAmount,
                totalSpent: budgetItem.actualSpent || 0,
                transactions: selectedCategoryTransactions.transactions || [],
              });
            }
            setCurrentBottomSheet('categoryTransactions');
            setCurrentBudgetItem({ category: '', budget: '' });
            setOriginalBudgetAmount(0);
          } else {
            handleCloseAddEditBottomSheet();
          }

          if (currentBudgetItem.category === 'addNew') {
            await getCategories();
          }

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
        // Reset refresh params to force refresh after deletion
        lastRefreshParamsRef.current = '';
        // Refresh all budget-related data after successful deletion (force refresh)
        await refreshAllBudgetData(true);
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
    console.log('Editing item: ', item);
    setCurrentBottomSheet('addEdit');
    setCurrentBudgetItem({
      _id: item._id,
      category: item.name,
      reason: item.reason || null,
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

  const handleCategoryPress = (details: CategoryTransactionsDetails) => {
    setSelectedCategoryTransactions(details);
    setCurrentBottomSheet('categoryTransactions');
  };

  const handleCategoryLongPress = (details: CategoryTransactionsDetails) => {
    Vibration.vibrate(50)

    const budgetItem = budgetData?.budget.categories.find(
      cat => cat.name === details.category || cat._id === details.category,
    );

    if (budgetItem) {
      setOriginalBudgetAmount(budgetItem.budgetedAmount);
      setCurrentBudgetItem({
        _id: budgetItem._id,
        category: budgetItem.name,
        reason: budgetItem.reason || undefined,
        budget: budgetItem.budgetedAmount.toString(),
      });

      setOldBudgetDetailsForAnalytics({
        category: budgetItem.name,
        amount: budgetItem.budgetedAmount,
        period: currentBudget,
      });

      setCurrentBottomSheet('addEdit');
      CrashReporter.logEvent('EditBudget Opened from LongPress', {
        category: budgetItem.name,
      });
    }
  };

  const handleCloseCategoryTransactions = () => {
    setCurrentBottomSheet('');
    setSelectedCategoryTransactions(null);
  };

  const handleEditBudgetFromTransactions = () => {
    // const budgetItem = budgetData?.budget.categories.find(
    //   cat => cat.name === selectedCategoryTransactions?.category,
    // );
    // if (budgetItem) {
    //   setOriginalBudgetAmount(budgetItem.budgetedAmount);
    //   setCurrentBudgetItem({
    //     _id: budgetItem._id,
    //     category: budgetItem.name,
    //     budget: budgetItem.budgetedAmount.toString(),
    //   });
    //   setOldBudgetDetailsForAnalytics({
    //     category: budgetItem.name,
    //     amount: budgetItem.budgetedAmount,
    //     period: currentBudget,
    //   });
    //   setCurrentBottomSheet('addEdit');
    //   CrashReporter.logEvent('EditBudget Opened from Transactions', {
    //     category: budgetItem.name,
    //   });
    // }
  };

  const handleRefreshCategoryTransactions = async () => {
    // Refresh all budget data when refreshing category transactions (force refresh)
    await refreshAllBudgetData(true);
    if (selectedCategoryTransactions?.category) {
      const budgetItem = budgetData?.budget.categories.find(
        cat => cat.name === selectedCategoryTransactions?.category,
      );
      if (budgetItem) {
        setSelectedCategoryTransactions(prev => ({
          ...prev!,
          budgeted: budgetItem.budgetedAmount,
          totalSpent: budgetItem.actualSpent || 0,
        }));
      }
    }
  };

  const handleEditTransaction = (transaction: CategoryTransaction) => {
    const roundedAmount = Math.round(transaction.amount || 0);
    setCurrentExpenseItem({
      _id: transaction.id,
      category: transaction.category || transaction.tag || '',
      expense: roundedAmount.toString(),
      merchant: transaction.merchant || '',
    });
    setOriginalExpenseAmount(roundedAmount);
    setMerchantError('');
    setCurrentBottomSheet('editTransaction');
    
    // Set old expense details for analytics
    setOldExpenseDetailsForAnalytics({
      category: transaction.category || transaction.tag || '',
      amount: roundedAmount,
      date: transaction.date,
    });
    
    CrashReporter.logEvent('EditTransaction Opened', {
      transactionId: transaction.id,
      merchant: transaction.merchant,
    });
  };

  const handleSaveTransaction = async () => {
    try {
      if (
        !currentExpenseItem.merchant ||
        currentExpenseItem.merchant.trim() === ''
      ) {
        setMerchantError('Merchant name is required');
        return;
      }
      setMerchantError('');

      // Format date similar to Expenses screen: YYYY-MM-1
      const monthIndex = monthToIndex[currentMonth];
      const formattedDate = `${currentYear}-${String(monthIndex + 1).padStart(2, '0')}-01`;
      
      const formData: ISaveExpensesReq = {
        category: currentExpenseItem.category,
        amount: currentExpenseItem.expense,
        date: formattedDate,
        merchantName: currentExpenseItem.merchant || undefined,
      };

      CrashReporter.logEvent('SaveTransaction Attempt', formData);

      // Close both editTransaction and categoryTransactions sheets
      setCurrentBottomSheet('');
      setSelectedCategoryTransactions(null);
      setCurrentExpenseItem({category: '', expense: '', merchant: ''});
      setOriginalExpenseAmount(0);
      setMerchantError('');
      
      setTimeout(async () => {
        await refreshAllBudgetData(true);
      }, 100);

      const result = await saveExpense(formData);
      const {response} = result || {};

      if (response?.success) {
        CrashReporter.logEvent('SaveTransaction Success', {
          category: formData.category,
          amount: formData.amount,
        });
      } else {
        CrashReporter.reportApiFailure('saveExpense', response, {
          screen: 'BudgetTrackingScreen',
          reason: 'Save transaction failed',
          data: formData,
        });
      }
    } catch (error) {
      CrashReporter.reportApiFailure('saveExpense', error, {
        screen: 'BudgetTrackingScreen',
        reason: 'Exception in handleSaveTransaction',
        data: currentExpenseItem,
      });
    }
  };

  const handleCancelEditTransaction = () => {
    // Close both editTransaction and categoryTransactions sheets
    setCurrentBottomSheet('');
    setSelectedCategoryTransactions(null);
    setCurrentExpenseItem({category: '', expense: '', merchant: ''});
    setOriginalExpenseAmount(0);
    setMerchantError('');
  };

  const handleBudgetTypeChange = (type: 'Monthly' | 'Yearly') => {
    setCurrentBudget(type);
    CrashReporter.logEvent('BudgetType Changed', { newType: type });
  };

  const handleOpenAddBudget = () => {
    setCurrentBottomSheet('addEdit');
    CrashReporter.logEvent('BottomSheet Opened', { type: 'addEdit' });
  };

  const handleOpenCustomFilter = () => {
    setCurrentBottomSheet('calendar');
    CrashReporter.logEvent('BottomSheet Opened', { type: 'calendar' });
  };

  const handleCustomDateRangeSubmit = (dates: {
    startDate: string;
    endDate: string;
  }) => {
    setfilterDates({
      startDate: dates.startDate,
      endDate: dates.endDate,
    });
    setCurrentBottomSheet('');
    CrashReporter.logEvent('CustomDateRange Applied', dates);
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
    allCategories,
    customCategoryName,
    setCustomCategoryName,
    reasonForUpdate,
    setReasonForUpdate,
    currentBudgetItem,
    setCurrentBudgetItem,
    filterDates,
    setfilterDates,
    deletableBudget,
    selectedCategoryTransactions,
    setSelectedCategoryTransactions,
    originalBudgetAmount,
    setOriginalBudgetAmount,
    currentExpenseItem,
    setCurrentExpenseItem,
    merchantError,
    setMerchantError,
    originalExpenseAmount,
    shouldShowAddBtn,

    // Data
    budgetData,
    budgetChartData,
    comparisonCurrentMonthData,
    comparisonPreviousMonthData,
    summaryTableDataFormatted,
    categories,

    // Loading states
    getCategoriesLoading,
    getOrSaveBudgetLoading,
    updateBudgetLoading,
    getBudgetChartDataLoading,
    getComparisonDataLoading,
    getSummaryTableLoading,
    isDeletingInProgress,
    getOrSaveExpenseLoading,

    // Handlers
    handleCloseAddEditBottomSheet,
    handleSaveBudget,
    handleDelete,
    deleteSelectedBudget,
    handleNext,
    handlePrevious,
    handleEdit,
    handleCategoryPress,
    handleCategoryLongPress,
    handleCloseCategoryTransactions,
    handleEditBudgetFromTransactions,
    handleRefreshCategoryTransactions,
    handleEditTransaction,
    handleSaveTransaction,
    handleCancelEditTransaction,
    handleBudgetTypeChange,
    handleOpenAddBudget,
    handleOpenCustomFilter,
    handleCustomDateRangeSubmit,

    // Functions
    getOrSaveBudget,
    getChartData,
    getComparisonData,
    getSummaryTable,
    getCategories,
    setOldBudgetDetailsForAnalytics,
    refreshAllBudgetData,
  };
};
