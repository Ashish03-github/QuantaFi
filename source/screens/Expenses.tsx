import {View, Text, ScrollView} from 'react-native';
import React from 'react';
import {Content} from '../components/common';
import {ButtonProps} from '../components/common/Button';
import {getMonthIndex, getMonthName} from '../utils/datetime';
import {
  useGetCategory,
  useGetExpenses,
  useGetExpensesCategories,
  useGetExpensesChart,
  useSaveExpense,
  useTheme,
} from '../hooks';
import {useBudgetStyles} from '../components/pages/BudgetTracking';
import {
  AddEditExpense,
  ExpenseChart,
  ExpensesData,
} from '../components/pages/Expenses';
import {SCREEN_HEIGHT} from '../theme/layout';
import {ISaveBudgetRes, ISaveExpensesReq} from '../hooks/index.type';

interface ICategory {
  label: string;
  value: string;
}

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
  const [showExpenseBottomSheet, setShowExpenseBottomSheet] =
    React.useState<boolean>(false);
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

  const {Colors} = useTheme();
  const {styles} = useBudgetStyles();
  const {getChartDataLoading, getChartData, chartData} =
    useGetExpensesChart(filterDates);
  const {getExpenseCategoriesLoading, expenseCategories} =
    useGetExpensesCategories();
  const {getOrSaveExpenseLoading, saveExpense} = useSaveExpense({
    id: currentExpenseItem._id,
  });
  const {getExpensesLoading, getExpenses, expenses} = useGetExpenses({
    type: currentExpenseType,
    month: currentMonth,
    year: currentYear,
  });

  React.useEffect(() => {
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
      onPress: () => setCurrentExpenseType('monthly'),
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
      onPress: () => setCurrentExpenseType('yearly'),
    },
  ];

  const handleCloseBottomSheet = () => {
    setShowExpenseBottomSheet(false);
    setCurrentExpenseItem({category: '', expense: ''});
  };

  const handleAddExpense = async () => {
    const formData: ISaveExpensesReq = {
      category: currentExpenseItem.category,
      amount: currentExpenseItem.expense,
      date: `${currentYear}-${currentMonth}-1`,
    };
    const data = await saveExpense(formData);
    if (data?.success) {
      await getExpenses();
      await getChartData();
      handleCloseBottomSheet();
    }
  };

  return (
    <Content
      headerText="Expenses"
      bottomSheetTitle={
        currentExpenseItem._id
          ? `Update expenses for ${currentExpenseItem.category}`
          : 'Add Expense'
      }
      bottomSheetContent={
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
      }
      bottomSheetHeight={currentExpenseItem._id ? 280 : 320}
      showBottomSheet={showExpenseBottomSheet}
      onCloseBottomSheet={handleCloseBottomSheet}>
      <ScrollView
        style={{height: SCREEN_HEIGHT - 200}}
        showsVerticalScrollIndicator={false}>
        <ExpensesData
          loading={
            getExpenseCategoriesLoading ||
            getExpensesLoading ||
            getOrSaveExpenseLoading
          }
          buttons={buttons}
          onAddMore={() => setShowExpenseBottomSheet(true)}
          expensesData={expenses}
          showAddBtn={currentExpenseType === 'monthly'}
          headingText={
            currentExpenseType === 'monthly'
              ? currentMonth + ' ' + currentYear
              : currentYear.toString()
          }
          handleEdit={item => {
            setShowExpenseBottomSheet(true);
            setCurrentExpenseItem({
              _id: item._id,
              category: item.category,
              expense: item.amount.toString(),
            });
          }}
          handleNext={() => {
            if (currentExpenseType === 'monthly') {
              const monInd = getMonthIndex(currentMonth);
              if (monInd === 11) {
                setCurrentMonth(getMonthName(0));
                setCurrentYear(prevVal => prevVal + 1);
              } else {
                setCurrentMonth(getMonthName(monInd + 1));
              }
            } else {
              setCurrentYear(prevVal => prevVal + 1);
            }
          }}
          handlePrevious={() => {
            if (currentExpenseType === 'monthly') {
              const monInd = getMonthIndex(currentMonth);
              if (monInd === 0) {
                setCurrentMonth(getMonthName(11));
                setCurrentYear(prevVal => prevVal - 1);
              } else {
                setCurrentMonth(getMonthName(monInd - 1));
              }
            } else {
              setCurrentYear(prevVal => prevVal - 1);
            }
          }}
        />
        <ExpenseChart
          chartData={chartData}
          setfilterDates={setfilterDates}
          getChartDataLoading={getChartDataLoading}
        />
      </ScrollView>
    </Content>
  );
};

export default ExpensesScreen;
