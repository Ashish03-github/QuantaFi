import {View, Text, ScrollView, Platform} from 'react-native';
import React from 'react';
import {Content} from '../components/common';
import {ButtonProps} from '../components/common/Button';
import {getMonthIndex, getMonthName, monthToIndex} from '../utils/datetime';
import {
  useBudgetSummaryTable,
  useDeleteExpenses,
  useGetCategory,
  useGetExpenseHistory,
  useGetExpenses,
  useGetExpensesCategories,
  useGetExpensesChart,
  useSaveExpense,
  useTheme,
} from '../hooks';
import {BudgetTable, useBudgetStyles} from '../components/pages/BudgetTracking';
import {
  AddEditExpense,
  DeleteExpenses,
  ExpenseChart,
  ExpensesData,
  ExpenseTable,
} from '../components/pages/Expenses';
import {SCREEN_HEIGHT} from '../theme/layout';
import {ISaveBudgetRes, ISaveExpensesReq} from '../hooks/index.type';
import {scale, verticalScale} from '../theme/scale';
import CrashReporter from '../utils/Crashlytics/CrashReporter';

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
  }>({category: '', expense: ''});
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

  // hooks
  const {Colors} = useTheme();
  const {styles} = useBudgetStyles();
  const {getChartDataLoading, getChartData, chartData} =
    useGetExpensesChart(filterDates);
  const {getExpenseCategoriesLoading, expenseCategories} =
    useGetExpensesCategories({
      month: monthToIndex[currentMonth],
      year: currentYear,
    });
  const {getOrSaveExpenseLoading, saveExpense, setOldExpenseDetailsForAnalytics} = useSaveExpense({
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
  const {deleteExpense, isDeletingInProgress, setExpenseDetailsForAnalytics} = useDeleteExpenses(
    deletableExpense.id,
  );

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

  const handleAddExpense = async () => {
    try {
      const formData: ISaveExpensesReq = {
        category: currentExpenseItem.category,
        amount: currentExpenseItem.expense,
        date: `${currentYear}-${currentMonth}-1`,
      };

      CrashReporter.logEvent('AddExpenseAttempt', formData);

      const data = await saveExpense(formData);

      if (data?.success) {
        CrashReporter.logEvent('AddExpenseSuccess', {
          category: formData.category,
          amount: formData.amount,
        });
        await getExpenses();
        await getChartData();
        await getExpensesHistory();
        handleCloseBottomSheet();
      } else {
        CrashReporter.reportApiFailure('saveExpense', data, {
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
        getExpenses();
        getChartData();
        getExpensesHistory();
        setDeletableExpense({id: '', text: ''});
        setCurrentBottomSheet('');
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

  const handleCloseBottomSheet = () => {
    setCurrentBottomSheet('');
    setCurrentExpenseItem({category: '', expense: ''});
    CrashReporter.logEvent('BottomSheet Closed');
  };

  // const handleAddExpense = async () => {
  //   const formData: ISaveExpensesReq = {
  //     category: currentExpenseItem.category,
  //     amount: currentExpenseItem.expense,
  //     date: `${currentYear}-${currentMonth}-1`,
  //   };
  //   try {
  //     CrashReporter.logEvent('AddExpense Attempted', {
  //       category: formData.category,
  //       amount: formData.amount,
  //     });
  //     const data = await saveExpense(formData);
  //     if (data?.success) {
  //       await getExpenses();
  //       await getChartData();
  //       await getExpensesHistory();
  //       handleCloseBottomSheet();
  //       CrashReporter.logEvent('AddExpense Success', {
  //         category: formData.category,
  //         amount: formData.amount,
  //       });
  //     }
  //   } catch (error) {
  //     CrashReporter.logEvent('Expenses Screen', {
  //       reason: 'AddExpense Failed',
  //     });
  //   }
  // };

  const handleNext = () => {
    if (currentExpenseType === 'monthly') {
      const monInd = getMonthIndex(currentMonth);
      if (monInd === 11) {
        setCurrentMonth(getMonthName(0));
        setCurrentYear(prev => prev + 1);
      } else setCurrentMonth(getMonthName(monInd + 1));
    } else setCurrentYear(prev => prev + 1);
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
      } else setCurrentMonth(getMonthName(monInd - 1));
    } else setCurrentYear(prev => prev - 1);
    CrashReporter.logEvent('Month/Year Navigated Previous', {
      currentMonth,
      currentYear,
    });
  };
  const handleDelete = (expenseId: string, text: string) => {
    setCurrentBottomSheet('Delete');
    setDeletableExpense({id: expenseId, text});
    
    // Find the expense item to get its details for analytics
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
          contentHeight: verticalScale(320),
          handleClose: handleCloseBottomSheet,
          content: (
            <AddEditExpense
              activeCategories={activeCategories}
              currentExpenseItem={currentExpenseItem}
              setCurrentExpenseItem={setCurrentExpenseItem}
              handleSaveExpense={handleAddExpense}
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
          handleClose: handleCloseBottomSheet,
          content: (
            <AddEditExpense
              activeCategories={activeCategories}
              currentExpenseItem={currentExpenseItem}
              setCurrentExpenseItem={setCurrentExpenseItem}
              handleSaveExpense={handleAddExpense}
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
            setCurrentExpenseItem({
              _id: item._id,
              category: item.category,
              expense: item.amount.toString(),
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

          // handleDelete={(id, text) => {
          //   setCurrentBottomSheet('Delete');
          //   setDeletableExpense({id, text});
          //   CrashReporter.logEvent('OpenDeleteExpenseSheet', {id, text});
          // }}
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
