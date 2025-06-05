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
import { scale, verticalScale } from '../theme/scale';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

interface ICategory {
  label: string;
  value: string;
}

type BottomSheetType = "Add" |"Edit" | "Delete" | ''
const ExpensesScreen = () => {
  const [currentExpenseType, setCurrentExpenseType] = React.useState<
    'monthly' | 'yearly'
  >('monthly');

  const date = new Date();
  const [ isSheetInputInFocus, setIsSheetInputInFocus ] = React.useState<boolean>(false)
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
  const [activeCategories, setActiveCategories] = React.useState<ICategory[]>([]);
  const [filterDates, setfilterDates] = React.useState<{
    startDate: string;
    endDate: string;
  }>({startDate: '', endDate: ''});

  const [selectedCategory, setSelectedCategory] = React.useState<string>('All');
  const [selectedRange, setSelectedRange] = React.useState<string>('6months');
  const [ deletableExpense, setDeletableExpense ] = React.useState<{
    id:string,text:string}>({id:'',text:''})
  const [ currentButtomSheet, setCurrentBottomSheet] = React.useState<BottomSheetType>('')

  // hook
  const {Colors} = useTheme();
  const {styles} = useBudgetStyles();
  const {getChartDataLoading, getChartData, chartData} =
    useGetExpensesChart(filterDates);
  const {getExpenseCategoriesLoading, expenseCategories} =
    useGetExpensesCategories({
      month:monthToIndex[currentMonth],
      year:currentYear
    });
  const {getOrSaveExpenseLoading, saveExpense} = useSaveExpense({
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

  const { deleteExpense, isDeletingInProgress } = useDeleteExpenses(deletableExpense.id)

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

  // React.useEffect(()=>{
  //   if(deletableExpense){
  //     deleteExpense()
  //     getExpenses()
  //     getChartData()
  //     getExpensesHistory()
  //   }
  // },[deletableExpense])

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
    setCurrentBottomSheet('')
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
      await getExpensesHistory();
      handleCloseBottomSheet();
    }
  };

  const handleDelete = (expenseId:string,text:string) =>{
    setCurrentBottomSheet('Delete')
    setDeletableExpense({ id:expenseId, text })
  }

  const deleteSelectedExpense = async () =>{
    let { response } = await deleteExpense()
    if(response?.success){
      getExpenses()
      getChartData()
      getExpensesHistory()
      setDeletableExpense({id:'',text:''})
      setCurrentBottomSheet('')
    }
  }

  const bottomSheetContent = () =>{
    let returnValue = {
      text:'',
      content:<></>,
      contentHeight:560,
      handleClose: () => setCurrentBottomSheet('')
    }

    switch (currentButtomSheet) {
      case "Add":
        return {
          text: "Add Expense",
          // contentHeight: isSheetInputInFocus && Platform.OS ==="ios" ? 550 : 320,
          contentHeight: verticalScale(300),
          handleClose : () => setCurrentBottomSheet(''),
          content: (
            <AddEditExpense
              activeCategories={activeCategories}
              currentExpenseItem={currentExpenseItem}
              setCurrentExpenseItem={setCurrentExpenseItem}
              handleSaveExpense={handleAddExpense}
              //setIsSheetInputInFocus={setIsSheetInputInFocus}
              disabled={
                !(currentExpenseItem.expense && currentExpenseItem.category) ||
                currentExpenseItem.expense === '0'
              }
            />
          )
      }
      case "Edit":
      return {
        text: `Update expenses for ${currentExpenseItem.category}`,
        //contentHeight: isSheetInputInFocus && Platform.OS ==="ios" ? 550 : 280,
        handleClose : () => setCurrentBottomSheet(''),
        content: (
          <AddEditExpense
            activeCategories={activeCategories}
            currentExpenseItem={currentExpenseItem}
            setCurrentExpenseItem={setCurrentExpenseItem}
            //setIsSheetInputInFocus={setIsSheetInputInFocus}
            handleSaveExpense={handleAddExpense}
            disabled={
              !(currentExpenseItem.expense && currentExpenseItem.category) ||
              currentExpenseItem.expense === '0'
            }
          />
        )
      }
      case "Delete":
      return {
        text : 'Delete Expense',
        contentHeight : scale(210),
        content : (
          <DeleteExpenses
            text={deletableExpense.text}
            onPress={deleteSelectedExpense}
            setCurrentBottomSheet={setCurrentBottomSheet}
          />
        )
      }
      default : returnValue
    }
  }

  return (
    <Content
      headerText="Expenses"
      bottomSheetTitle={bottomSheetContent()?.text}
      bottomSheetContent={bottomSheetContent()?.content}
      bottomSheetHeight={bottomSheetContent()?.contentHeight}
      showBottomSheet={bottomSheetContent()?.text !== ''}
      onCloseBottomSheet={handleCloseBottomSheet}
    >
      <KeyboardAwareScrollView
        style={{height: SCREEN_HEIGHT - 200}}
        showsVerticalScrollIndicator={false}>
        <ExpensesData
          loading={
            getExpenseCategoriesLoading ||
            getExpensesLoading ||
            getOrSaveExpenseLoading || 
            isDeletingInProgress
          }
          buttons={buttons}
          onAddMore={() => setCurrentBottomSheet('Add')}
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
          }}
          handleNext={() => {
            if (currentExpenseType === 'monthly') {
              const monInd = getMonthIndex(currentMonth);
              if (monInd === 11) {
                setCurrentMonth(getMonthName(0));
                setCurrentYear(prevVal => prevVal + 1);
              } else {
                console.log(getMonthIndex(currentMonth))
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
      </KeyboardAwareScrollView>
    </Content>
  );
};

export default ExpensesScreen;
