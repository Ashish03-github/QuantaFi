import React, {useCallback} from 'react';
import {Content, CustomDateRange} from '../components/common';
import {ButtonProps} from '../components/common/Button';
import {
  useBudgetSummaryTable,
  useDeleteBudget,
  useDeleteExpenses,
  useGetCategory,
  useGetExpensesAgainstBudget,
  useGetOrSaveBudget,
  useTheme,
  useUpdateBudget,
} from '../hooks';
import {
  AddEditBudget,
  BudgetChart,
  BudgetData,
  BudgetTable,
  DeleteBudget,
  useBudgetStyles,
} from '../components/pages/BudgetTracking';
import {Platform, ScrollView} from 'react-native';
import {SCREEN_HEIGHT} from '../theme/layout';
import {useFocusEffect} from '@react-navigation/native';
import {ISaveBudgetReq, ISaveBudgetRes} from '../hooks/index.type';
import {getMonthIndex, getMonthName} from '../utils/datetime';
import { ICategory as IBudgetCategory } from '../hooks/index.type';
import { formatCurrency } from '../utils/formattedText';
import { scale, verticalScale } from '../theme/scale';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

interface ICategory {
  label: string;
  value: string;
}

interface IDeleteBudget {
  budgetId:string,
  categoryId:string,
  text:string
}

export type BottomSheetType =
 'addEdit' | 'delete' | 'calendar' | ''
  

const BudgetTrackingScreen = () => {
  const [currentBudget, setCurrentBudget] = React.useState<
    'Monthly' | 'Yearly'
  >('Monthly');

  const date = new Date();
  const [currentMonth, setCurrentMonth] = React.useState<string>(
    getMonthName(date.getMonth()),
  );
  const [currentYear, setCurrentYear] = React.useState<number>(
    date.getFullYear(),
  );

  const [currentButtomSheet, setCurrentBottomSheet] = React.useState<BottomSheetType>('');
  const [activeCategories, setActiveCategories] = React.useState<ICategory[]>(
    [],
  );
  const [customCategoryName, setCustomCategoryName] = React.useState<{
    value: string;
    error: string;
  }>({value: '', error: ''});
  const [currentBudgetItem, setCurrentBudgetItem] = React.useState<{
    _id?: string;
    category: string;
    budget: string;
  }>({category: '', budget: ''});

  const [filterDates, setfilterDates] = React.useState<{
    startDate: string;
    endDate: string;
  }>({startDate: '', endDate: ''});

  const [calendarDate, setCalendarDate] = React.useState<{
    startDate: string;
    endDate: string;
  }>({startDate: '', endDate: ''});
  
  const [ deletableBudget, setDeletableBudget] = React.useState<IDeleteBudget>({ budgetId:'', categoryId:'', text:''})

  const {Colors} = useTheme();
  const {styles} = useBudgetStyles();
  const {getCategoriesLoading, getCategories, categories} = useGetCategory();

  const {getOrSaveBudgetLoading, getOrSaveBudget, budgetData} =
    useGetOrSaveBudget({
      noToast: true,
    });
  const {updateBudgetLoading, updateBudget} = useUpdateBudget({
    budgetId: budgetData?.budget._id,
  });
  const {getChartDataLoading, getChartData, chartData} =
    useGetExpensesAgainstBudget(filterDates);
  const {getSummaryTableLoading, getSummaryTable, summaryTableDataFormatted} =
    useBudgetSummaryTable();
  
  const { isDeletingInProgress, deleteBudget } = 
  useDeleteBudget({budgetId:deletableBudget.budgetId, categoryId:deletableBudget.categoryId})

  React.useEffect(() => {
    let tempCat: ICategory[] = [];
    if (categories?.categories.length) {
      categories.categories.map(cat => {
        tempCat.push({label: cat, value: cat});
      });
      tempCat.push({label: 'Add New +', value: 'addNew'});

      if (budgetData?.budget.categories.length) {
        budgetData?.budget.categories.forEach(category => {
          tempCat = tempCat.filter(item => item.value !== category.name);
        });
      }

      setActiveCategories(tempCat);
    }
  }, [categories, budgetData]);

  // React.useEffect(()=>{
  //   if(deletableBudget.budgetId && deletableBudget.categoryId){
  //     deleteBudget()
  //     const formData: ISaveBudgetReq = {
  //       period: currentBudget,
  //       month: currentMonth,
  //       year: currentYear,
  //     };
  //     getOrSaveBudget(formData);
  //     getChartData();
  //     getSummaryTable();
  //   }
  // },[deletableBudget])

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

  const buttons: ButtonProps[] = [
    {
      label: 'Monthly',
      withGradient: false,
      style: [
        styles.button,
        {
          borderColor:
            currentBudget === 'Monthly'
              ? Colors.primaryColor
              : Colors.backgroundColor2,
        },
      ],
      textStyle: {
        color: currentBudget === 'Monthly' ? Colors.primaryColor : Colors.white,
      },
      onPress: () => setCurrentBudget('Monthly'),
    },
    {
      label: 'Yearly',
      withGradient: false,
      style: [
        styles.button,
        {
          marginLeft: 5,
          borderColor:
            currentBudget === 'Yearly'
              ? Colors.primaryColor
              : Colors.backgroundColor2,
        },
      ],
      textStyle: {
        color: currentBudget === 'Yearly' ? Colors.primaryColor : Colors.white,
      },
      onPress: () => setCurrentBudget('Yearly'),
    },
  ];

  // React.useEffect(() => {
  //   if (currentButtomSheet === 'addEdit') {
  //     if (currentBudgetItem.category === 'addNew') {
  //       setBottomSheetHeight(customCategoryName.error ? 480 : 440);
  //     } else {
  //       setBottomSheetHeight(320);
  //     }
  //   }
  // }, [customCategoryName.error, currentBudgetItem.category, currentButtomSheet]);


  const handleCloseAddEditBottomSheet = () => {
    setCurrentBottomSheet('');
    setCurrentBudgetItem({category: '', budget: ''});
    setCustomCategoryName({value: '', error: ''});
  };

  const handleSaveBudget = async () => {
    if (currentBudgetItem.category === 'addNew' && !customCategoryName.value) {
      setCustomCategoryName(prevVal => ({
        ...prevVal,
        error: 'Please enter category name',
      }));
    } else {
      let totalBudget = 0;
      const budCat = budgetData?.budget.categories.length
        ? budgetData.budget.categories
        : [];
      let categories: ISaveBudgetRes['budget']['categories'] = [];
      if (currentBudgetItem._id) {
        budCat.length &&
          budCat.forEach(cat => {
            if (cat._id === currentBudgetItem._id) {
              cat.name =
                currentBudgetItem.category === 'addNew'
                  ? customCategoryName.value
                  : currentBudgetItem.category;
              cat.budgetedAmount = Number(currentBudgetItem.budget);
            }
          });

        categories = budCat;
        budCat.forEach(item => {
          totalBudget += Number(item.budgetedAmount);
        });
      } else {
        categories = [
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

        categories.forEach(item => {
          totalBudget += Number(item.budgetedAmount);
        });
      }

      const formData = {
        period: currentBudget,
        month: currentMonth,
        year: currentYear,
        totalBudget,
        categories,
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
        if (currentBudgetItem.category === 'addNew') await getCategories();
      }
    }
  };

  // const handlDelete = (item:IBudgetCategory) =>{    
  //   if(budgetData?.budget){
  //     setDeletableBudget({
  //       budgetId:budgetData?.budget._id,
  //       categoryId:item._id || ''
  //     })
  //   }
  // }
  const handleDelete = ({
    budgetId,
    categoryId,
    text
  }:IDeleteBudget) =>{
    setCurrentBottomSheet('delete')
    setDeletableBudget({ budgetId, categoryId, text })
  }

  const deleteSelectedBudget = async () =>{
    let { response } = await deleteBudget()    
    if(response?.success){
      const formData: ISaveBudgetReq = {
        period: currentBudget,
        month: currentMonth,
        year: currentYear,
      };
      getOrSaveBudget(formData);
      getChartData();
      getSummaryTable();
      setDeletableBudget({budgetId:'', categoryId:'', text:''})
      setCurrentBottomSheet('')
    }
  }

  const getBottomSheetDetails = () => {
    const returnValue = {
      text: '',
      content: <></>,
      contentHeight: 560,
      handleClose: () => {},
    };
    switch (currentButtomSheet) {
      case 'addEdit':
        returnValue.text = currentBudgetItem._id
        ? `Update budget for ${currentBudgetItem.category}`
        : 'Set a budget';
        returnValue.handleClose = handleCloseAddEditBottomSheet;

        const isAddingNewCategory = currentBudgetItem.category === 'addNew';
        let contentHeight = verticalScale(300)
        const hasError = customCategoryName.error;
        
        if (currentBudgetItem.category === 'addNew') {
          console.log("isAddingNewCategory",currentBudgetItem.category, "hasError =>",hasError)
          contentHeight = hasError ? 560 : 500;
        }
        returnValue.contentHeight = contentHeight
        console.log(contentHeight)
        returnValue.content = (
          <AddEditBudget
            customCategoryName={customCategoryName}
            setCustomCategoryName={setCustomCategoryName}
            activeCategories={activeCategories}
            currentBudgetItem={currentBudgetItem}
            //setIsSheetInputInFocus={setIsSheetInputInFocus}
            setCurrentBudgetItem={setCurrentBudgetItem}
            handleSaveBudget={handleSaveBudget}
            disabled={
              !(currentBudgetItem.budget && currentBudgetItem.category) ||
              currentBudgetItem.budget === '0' ||
              (currentBudgetItem.category === 'addNew' &&
                !customCategoryName.value)
            }
          />
        );
        break;
      case 'calendar':
        returnValue.text = 'Select start and end date:';
        returnValue.handleClose = () => setCurrentBottomSheet('');
        returnValue.content = (
          <CustomDateRange
            allowRangeSelection={true}
            allowBackwardRangeSelect={true}
            onDateChange={(date, type) => {
              if (type === 'START_DATE')
                setCalendarDate(prevVal => ({
                  ...prevVal,
                  startDate: date.toISOString().split('T')[0],
                }));
              else
                setCalendarDate(prevVal => ({
                  ...prevVal,
                  endDate: date.toISOString().split('T')[0],
                }));
            }}
            handleSubmit={dates => {
              setfilterDates({
                startDate: dates.startDate,
                endDate: dates.endDate,
              });
              setCurrentBottomSheet('');
            }}
          />
        );
        //returnValue.contentHeight = 500;
        break;
      
      case 'delete' :
        returnValue.text = 'Delete Budget';
        returnValue.handleClose = () => setCurrentBottomSheet('');
        returnValue.content = (
          <DeleteBudget
            text={deletableBudget.text}
            onPress={deleteSelectedBudget}
            setCurrentBottomSheet={setCurrentBottomSheet}
          />
        );
        returnValue.contentHeight = scale(210);
        break;
      
      default:
        returnValue.text = '';
        break;
    }
    return returnValue;
  };

  const shouldShowAddBtn = React.useMemo(() => {
    if (currentBudget !== 'Monthly') return false;

    const selectedMonthIndex = getMonthIndex(currentMonth);
    const today = new Date();
    const currentMonthIndex = today.getMonth();
    const currentYearValue = today.getFullYear();
    return (
      currentYear > currentYearValue ||
      (currentYear === currentYearValue && selectedMonthIndex >= currentMonthIndex)
    );
  }, [currentBudget, currentMonth, currentYear]);

  return (
    <Content
      headerText="Budget Tracking"
      bottomSheetTitle={getBottomSheetDetails().text}
      bottomSheetHeight={getBottomSheetDetails().contentHeight}
      bottomSheetContent={getBottomSheetDetails().content}
      showBottomSheet={currentButtomSheet !== ''}
      onCloseBottomSheet={getBottomSheetDetails().handleClose}>
      <KeyboardAwareScrollView
        contentContainerStyle={{ flexGrow : 1 }}
        enableOnAndroid={true}
        extraScrollHeight={100}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <BudgetData
          loading={
            getCategoriesLoading ||
            getOrSaveBudgetLoading ||
            updateBudgetLoading || 
            isDeletingInProgress
          }
          buttons={buttons}
          showAddBtn={shouldShowAddBtn}
          onAddMore={() => setCurrentBottomSheet('addEdit')}
          budgetData={budgetData}
          headingText={
            currentBudget === 'Monthly'
              ? currentMonth + ' ' + currentYear
              : currentYear.toString()
          }
          handleEdit={item => {
            setCurrentBottomSheet('addEdit');
            setCurrentBudgetItem({
              _id: item._id,
              category: item.name,
              budget: item.budgetedAmount.toString(),
            });
          }}
          handleNext={() => {
            if (currentBudget === 'Monthly') {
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
            if (currentBudget === 'Monthly') {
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

          // handlDelete = {(item:IBudgetCategory) =>{
          //     setCurrentBottomSheet('delete')  
          //     if(budgetData?.budget){
          //       setDeletableBudget({
          //         categoryId:item._id || '',
          //         budgetId:budgetData?.budget._id,
          //         text:`Budget of ${formatCurrency(item.budgetedAmount)} in category ${item.name} will be deleted.`,
          //       })
          //     }
          // }}
          handleDelete = {handleDelete}
        />
        <BudgetChart
          chartData={chartData}
          filterDates={filterDates}
          setfilterDates={setfilterDates}
          getChartDataLoading={getChartDataLoading}
          handleCustomFilter={() => setCurrentBottomSheet('calendar')}
        />
        <BudgetTable
          getSummaryTableLoading={getSummaryTableLoading}
          summaryTableDataFormatted={summaryTableDataFormatted}
        />
      </KeyboardAwareScrollView>
    </Content>
  );
};

export default BudgetTrackingScreen;
