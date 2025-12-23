import {View} from 'react-native';
import React from 'react';
import {Content} from '../../../components/common';
import {ButtonProps} from '../../../components/common/Button';
import {
  getMonthIndex,
  getMonthName,
  monthToIndex,
} from '../../../utils/datetime';
import {
  useDeleteExpenses,
  useGetExpenseHistory,
  useGetExpenses,
  useGetExpensesCategories,
  useGetExpensesChart,
  useSaveExpense,
} from '../hooks';
import {useBudgetStyles} from '../../Budget/components';
import {
  AddEditExpense,
  DeleteExpenses,
  ExpenseChart,
  ExpensesData,
  ExpenseTable,
} from '../components';
import {useTheme} from '../../../hooks';
import {ISaveExpensesReq} from '../types';
import {scale, verticalScale} from '../../../theme/scale';
import CrashReporter from '../../../utils/crashlytics/CrashReporter';

interface ICategory {
  label: string;
  value: string;
}

type BottomSheetType = 'Add' | 'Edit' | 'Delete' | '';
const ExpensesScreen = () => {
  const [currentExpenseType, setCurrentExpenseType] = React.useState<
    'monthly' | 'yearly'
  >('monthly');

  const date = new Date();
  const [currentMonth, setCurrentMonth] = React.useState<string>(
    getMonthName(date.getMonth()),
  );
  const [currentYear, setCurrentYear] = React.useState<number>(
    date.getFullYear(),
  );
  const [currentExpenseItem, setCurrentExpenseItem] = React.useState<{
    _id?: string;
    category: string;
    expense: string;
    merchant?: string;
  }>({category: '', expense: '', merchant: ''});
  const [activeCategories, setActiveCategories] = React.useState<ICategory[]>(
    [],
  );
  const [filterDates, setfilterDates] = React.useState<{
    startDate: string;
    endDate: string;
  }>({startDate: '', endDate: ''});
  const [selectedCategory, setSelectedCategory] = React.useState<string>('All');
  const [selectedRange, setSelectedRange] = React.useState<string>('6months');
  const [deletableExpense, setDeletableExpense] = React.useState<{
    id: string;
    text: string;
  }>({id: '', text: ''});
  const [currentButtomSheet, setCurrentBottomSheet] =
    React.useState<BottomSheetType>('');
  const [merchantError, setMerchantError] = React.useState<string>('');

  // hooks
  const {Colors} = useTheme();
  const {styles} = useBudgetStyles();
  const {getChartDataLoading, getChartData, chartData} =
    useGetExpensesChart(filterDates);
  const {getExpenseCategoriesLoading, expenseCategories, getExpneseCategories} =
    useGetExpensesCategories({
      month: monthToIndex[currentMonth],
      year: currentYear,
    });
  const {
    getOrSaveExpenseLoading,
    saveExpense,
    setOldExpenseDetailsForAnalytics,
  } = useSaveExpense({
    id: currentExpenseItem._id,
  });
  const {getExpensesLoading, getExpenses, expenses} = useGetExpenses({
    type: currentExpenseType,
    month: currentMonth,
    year: currentYear,
  });

  const getDateRange = (range: string) => {
    const endDate = new Date();
    const startDate = new Date();

    if (range === '30days') {
      startDate.setDate(endDate.getDate() - 30);
    } else if (range === '6months') {
      startDate.setMonth(endDate.getMonth() - 6);
    } else if (range === '1year') {
      startDate.setFullYear(endDate.getFullYear() - 1);
    }

    return {
      startDate: startDate.toISOString().split('T')[0],
      endDate: endDate.toISOString().split('T')[0],
    };
  };
  const {startDate, endDate} = getDateRange(selectedRange);

  const {
    getExpensesHistoryLoading,
    getExpensesHistory,
    summaryTableDataFormatted,
  } = useGetExpenseHistory(
    selectedCategory === 'All' ? '' : selectedCategory,
    startDate,
    endDate,
  );
  const {deleteExpense, isDeletingInProgress, setExpenseDetailsForAnalytics} =
    useDeleteExpenses(deletableExpense.id);

  const buttons: ButtonProps[] = [
    {
      label: 'Monthly',
      withGradient: false,
      style: [
        styles.button,
        {
          borderColor:
            currentExpenseType === 'monthly'
              ? Colors.primaryColor
              : Colors.backgroundColor2,
        },
      ],
      textStyle: {
        color:
          currentExpenseType === 'monthly' ? Colors.primaryColor : Colors.white,
      },
      onPress: () => {
        setCurrentExpenseType('monthly');
        CrashReporter.logEvent('SwitchExpenseType', {type: 'monthly'});
      },
    },
    {
      label: 'Yearly',
      withGradient: false,
      style: [
        styles.button,
        {
          marginLeft: 5,
          borderColor:
            currentExpenseType === 'yearly'
              ? Colors.primaryColor
              : Colors.backgroundColor2,
        },
      ],
      textStyle: {
        color:
          currentExpenseType === 'yearly' ? Colors.primaryColor : Colors.white,
      },
      onPress: () => {
        setCurrentExpenseType('yearly');
        CrashReporter.logEvent('SwitchExpenseType', {type: 'yearly'});
      },
    },
  ];

  React.useEffect(() => {
    CrashReporter.logEvent('ScreenLoaded', {
      screen: 'ExpensesScreen',
      expenseType: currentExpenseType,
    });
  }, []);

  React.useEffect(() => {
    try {
      let tempCat: ICategory[] = [];
      if (expenseCategories.length) {
        expenseCategories.map(cat => {
          tempCat.push({label: cat, value: cat});
        });

        if (expenses?.expenses.length) {
          expenses?.expenses.forEach(category => {
            tempCat = tempCat.filter(item => item.value !== category.category);
          });
        }
        setActiveCategories(tempCat);
      }
    } catch (error) {
      CrashReporter.reportScreenError('ExpensesScreen', error, {
        reason: 'Failed to prepare categories',
      });
    }
  }, [expenseCategories, expenses]);

  React.useEffect(() => {
    if (
      merchantError &&
      currentExpenseItem.merchant &&
      currentExpenseItem.merchant.trim() !== ''
    ) {
      setMerchantError('');
    }
  }, [currentExpenseItem.merchant]);

  const handleAddExpense = async () => {
    try {
      if (
        !currentExpenseItem.merchant ||
        currentExpenseItem.merchant.trim() === ''
      ) {
        setMerchantError('Merchant name is required');
        return;
      }
      setMerchantError('');

      const formData: ISaveExpensesReq = {
        category: currentExpenseItem.category,
        amount: currentExpenseItem.expense,
        date: `${currentYear}-${currentMonth}-1`,
        merchantName: currentExpenseItem.merchant || undefined,
      };

      CrashReporter.logEvent('AddExpenseAttempt', formData);

      handleCloseBottomSheet();
      setTimeout(async () => {
        await Promise.all([
          getExpenses(),
          getChartData(),
          getExpensesHistory(),
          getExpneseCategories(),
        ]);
      }, 100);

      const result = await saveExpense(formData);
      const {response} = result || {};

      if (response?.success) {
        CrashReporter.logEvent('AddExpenseSuccess', {
          category: formData.category,
          amount: formData.amount,
        });
      } else {
        CrashReporter.reportApiFailure('saveExpense', response, {
          screen: 'ExpensesScreen',
          reason: 'Add expense failed',
          data: formData,
        });
      }
    } catch (error) {
      CrashReporter.reportApiFailure('saveExpense', error, {
        screen: 'ExpensesScreen',
        reason: 'Exception in handleAddExpense',
        data: currentExpenseItem,
      });
    }
  };

  const deleteSelectedExpense = async () => {
    try {
      CrashReporter.logEvent('DeleteExpenseAttempt', {id: deletableExpense.id});

      let {response} = await deleteExpense();
      if (response?.success) {
        CrashReporter.logEvent('DeleteExpenseSuccess', {
          id: deletableExpense.id,
        });

        // Close the sheet and reset state first
        setDeletableExpense({id: '', text: ''});
        setCurrentBottomSheet('');

        // Then refresh all data after a brief delay to ensure sheet closes smoothly
        setTimeout(async () => {
          await Promise.all([
            getExpenses(),
            getChartData(),
            getExpensesHistory(),
            getExpneseCategories(),
          ]);
        }, 100);
      } else {
        CrashReporter.reportApiFailure('deleteExpense', response, {
          screen: 'ExpensesScreen',
          reason: 'Delete expense failed',
          data: deletableExpense,
        });
      }
    } catch (error) {
      CrashReporter.reportApiFailure('deleteExpense', error, {
        screen: 'ExpensesScreen',
        reason: 'Exception in deleteSelectedExpense',
        data: deletableExpense,
      });
    }
  };

  const handleCloseBottomSheet = () => {
    setCurrentBottomSheet('');
    setCurrentExpenseItem({category: '', expense: '', merchant: ''});
    setMerchantError('');
    CrashReporter.logEvent('BottomSheet Closed');
  };

  const handleNext = () => {
    if (currentExpenseType === 'monthly') {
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
    if (currentExpenseType === 'monthly') {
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

  const handleDelete = (expenseId: string, text: string) => {
    setCurrentBottomSheet('Delete');
    setDeletableExpense({id: expenseId, text});

    const expenseItem = expenses?.expenses.find(exp => exp._id === expenseId);
    if (expenseItem) {
      setExpenseDetailsForAnalytics({
        category: expenseItem.category,
        amount: expenseItem.amount,
        date: `${currentYear}-${currentMonth}-1`,
      });
    }

    CrashReporter.logEvent('DeleteExpense Opened', {expenseId, text});
  };

  const bottomSheetContent = () => {
    switch (currentButtomSheet) {
      case 'Add':
        return {
          text: 'Add Expense',
          contentHeight: verticalScale(400),
          handleClose: handleCloseBottomSheet,
          content: (
            <AddEditExpense
              activeCategories={activeCategories}
              currentExpenseItem={currentExpenseItem}
              setCurrentExpenseItem={setCurrentExpenseItem}
              handleSaveExpense={handleAddExpense}
              merchantError={merchantError}
              disabled={
                !(currentExpenseItem.expense && currentExpenseItem.category) ||
                currentExpenseItem.expense === '0'
              }
            />
          ),
        };
      case 'Edit':
        return {
          text: `Update expenses for ${currentExpenseItem.category}`,
          contentHeight: verticalScale(400),
          handleClose: handleCloseBottomSheet,
          content: (
            <AddEditExpense
              activeCategories={activeCategories}
              currentExpenseItem={currentExpenseItem}
              setCurrentExpenseItem={setCurrentExpenseItem}
              handleSaveExpense={handleAddExpense}
              merchantError={merchantError}
              disabled={
                !(currentExpenseItem.expense && currentExpenseItem.category) ||
                currentExpenseItem.expense === '0'
              }
            />
          ),
        };
      case 'Delete':
        return {
          text: 'Delete Expense',
          contentHeight: scale(220),
          content: (
            <DeleteExpenses
              text={deletableExpense.text}
              onPress={deleteSelectedExpense}
              setCurrentBottomSheet={setCurrentBottomSheet}
            />
          ),
        };
      default:
        return {
          text: '',
          content: <></>,
          contentHeight: verticalScale(560),
          handleClose: handleCloseBottomSheet,
        };
    }
  };

  return (
    <Content
      testID="expense-screen"
      headerText="Expenses"
      bottomSheetTitle={bottomSheetContent()?.text}
      bottomSheetContent={bottomSheetContent()?.content}
      bottomSheetHeight={bottomSheetContent()?.contentHeight}
      showBottomSheet={bottomSheetContent()?.text !== ''}
      onCloseBottomSheet={handleCloseBottomSheet}>
      <View style={{flex: 1}}>
        <ExpensesData
          loading={
            getExpenseCategoriesLoading ||
            getExpensesLoading ||
            getOrSaveExpenseLoading ||
            isDeletingInProgress
          }
          buttons={buttons}
          onAddMore={() => {
            setCurrentBottomSheet('Add');
            setMerchantError('');
            CrashReporter.logEvent('OpenAddExpenseSheet');
          }}
          expensesData={expenses}
          showAddBtn={currentExpenseType === 'monthly'}
          headingText={
            currentExpenseType === 'monthly'
              ? currentMonth + ' ' + currentYear
              : currentYear.toString()
          }
          handleEdit={item => {
            setCurrentBottomSheet('Edit');
            setMerchantError('');
            setCurrentExpenseItem({
              _id: item._id,
              category: item.category,
              expense: item.amount.toString(),
              merchant: (item as any).merchantName || item.merchant || '',
            });

            // Set old expense details for analytics
            setOldExpenseDetailsForAnalytics({
              category: item.category,
              amount: item.amount,
              date: `${currentYear}-${currentMonth}-1`,
            });

            CrashReporter.logEvent('OpenEditExpenseSheet', {
              id: item._id,
              category: item.category,
            });
          }}
          handlePrevious={handlePrevious}
          handleNext={handleNext}
          handleDelete={handleDelete}
        />

        <ExpenseChart
          chartData={chartData}
          setfilterDates={setfilterDates}
          getChartDataLoading={getChartDataLoading}
        />

        <ExpenseTable
          selectedRange={selectedRange}
          selectedCategory={selectedCategory}
          setSelectedRange={setSelectedRange}
          expenseCategories={expenseCategories}
          setSelectedCategory={setSelectedCategory}
          getSummaryTableLoading={getExpensesHistoryLoading}
          summaryTableDataFormatted={summaryTableDataFormatted}
        />
      </View>
    </Content>
  );
};

export default ExpensesScreen;
