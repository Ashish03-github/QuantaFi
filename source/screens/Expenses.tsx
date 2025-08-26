import {View} from 'react-native';
import React from 'react';
import {Content} from '../components/common';
import {ButtonProps} from '../components/common/Button';
import {getMonthIndex, getMonthName, monthToIndex} from '../utils/datetime';
import {
  useDeleteExpenses,
  useGetExpenseHistory,
  useGetExpenses,
  useGetExpensesCategories,
  useGetExpensesChart,
  useSaveExpense,
  useTheme,
} from '../hooks';
import {useBudgetStyles} from '../components/pages/BudgetTracking';
import {
  AddEditExpense,
  DeleteExpenses,
  ExpenseChart,
  ExpensesData,
  ExpenseTable,
} from '../components/pages/Expenses';
import {ISaveExpensesReq} from '../hooks/index.type';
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
  const {getChartDataLoading, getChartData, chartData} = useGetExpensesChart({
    startDate: '',
    endDate: '',
  });
  const {getExpenseCategoriesLoading, expenseCategories} =
    useGetExpensesCategories({
      month: monthToIndex[currentMonth],
      year: currentYear,
    });
  const {getOrSaveExpenseLoading, saveExpense} = useSaveExpense({
    id: currentExpenseItem._id,
  });
  const {getExpensesLoading, getExpenses, expenses} = useGetExpenses({
    type: currentExpenseType,
    month: currentMonth,
    year: currentYear,
  });
  const {
    getExpensesHistoryLoading,
    getExpensesHistory,
    summaryTableDataFormatted,
  } = useGetExpenseHistory(
    selectedCategory === 'All' ? '' : selectedCategory,
    '',
    '',
  );
  const {deleteExpense, isDeletingInProgress} = useDeleteExpenses(
    deletableExpense.id,
  );

  React.useEffect(() => {
    CrashReporter.logEvent('ExpensesScreen Opened', {
      expenseType: currentExpenseType,
      month: currentMonth,
      year: currentYear,
    });
  }, []);

  React.useEffect(() => {
    let tempCat: ICategory[] = [];
    if (expenseCategories.length) {
      expenseCategories.forEach(cat => tempCat.push({label: cat, value: cat}));
      if (expenses?.expenses.length) {
        expenses?.expenses.forEach(category => {
          tempCat = tempCat.filter(item => item.value !== category.category);
        });
      }
      setActiveCategories(tempCat);
    }
  }, [expenseCategories, expenses]);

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
        CrashReporter.logEvent('ExpenseType Changed', {newType: 'monthly'});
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
        CrashReporter.logEvent('ExpenseType Changed', {newType: 'yearly'});
      },
    },
  ];

  const handleCloseBottomSheet = () => {
    setCurrentBottomSheet('');
    setCurrentExpenseItem({category: '', expense: ''});
    CrashReporter.logEvent('BottomSheet Closed');
  };

  const handleAddExpense = async () => {
    const formData: ISaveExpensesReq = {
      category: currentExpenseItem.category,
      amount: currentExpenseItem.expense,
      date: `${currentYear}-${currentMonth}-1`,
    };
    try {
      CrashReporter.logEvent('AddExpense Attempted', {
        category: formData.category,
        amount: formData.amount,
      });
      const data = await saveExpense(formData);
      if (data?.success) {
        await getExpenses();
        await getChartData();
        await getExpensesHistory();
        handleCloseBottomSheet();
        CrashReporter.logEvent('AddExpense Success', {
          category: formData.category,
          amount: formData.amount,
        });
      }
    } catch (error) {
      CrashReporter.logEvent('Expenses Screen', {
        reason: 'AddExpense Failed',
      });
    }
  };

  const handleDelete = (expenseId: string, text: string) => {
    setCurrentBottomSheet('Delete');
    setDeletableExpense({id: expenseId, text});
    CrashReporter.logEvent('DeleteExpense Opened', {expenseId, text});
  };

  const deleteSelectedExpense = async () => {
    try {
      CrashReporter.logEvent('DeleteExpense Attempted', {
        expenseId: deletableExpense.id,
      });
      const {response} = await deleteExpense();
      if (response?.success) {
        await getExpenses();
        await getChartData();
        await getExpensesHistory();
        setDeletableExpense({id: '', text: ''});
        setCurrentBottomSheet('');
        CrashReporter.logEvent('DeleteExpense Success');
      }
    } catch (error) {
      CrashReporter.logEvent('Expense', {reason: 'DeleteExpense Failed'});
    }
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
            CrashReporter.logEvent('BottomSheet Opened', {type: 'AddExpense'});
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
            CrashReporter.logEvent('BottomSheet Opened', {
              type: 'EditExpense',
              expenseId: item._id,
            });
          }}
          handleNext={() => {
            if (currentExpenseType === 'monthly') {
              const monInd = getMonthIndex(currentMonth);
              setCurrentMonth(getMonthName(monInd === 11 ? 0 : monInd + 1));
              if (monInd === 11) setCurrentYear(prev => prev + 1);
            } else {
              setCurrentYear(prev => prev + 1);
            }
            CrashReporter.logEvent('Navigated Next Month/Year', {
              currentMonth,
              currentYear,
            });
          }}
          handlePrevious={() => {
            if (currentExpenseType === 'monthly') {
              const monInd = getMonthIndex(currentMonth);
              setCurrentMonth(getMonthName(monInd === 0 ? 11 : monInd - 1));
              if (monInd === 0) setCurrentYear(prev => prev - 1);
            } else {
              setCurrentYear(prev => prev - 1);
            }
            CrashReporter.logEvent('Navigated Previous Month/Year', {
              currentMonth,
              currentYear,
            });
          }}
          handleDelete={handleDelete}
        />
        <ExpenseChart
          chartData={chartData}
          setfilterDates={() => {}}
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
