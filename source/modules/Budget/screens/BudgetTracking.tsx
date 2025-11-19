import React, {useCallback} from 'react';
import {View} from 'react-native';
import {Content, CustomDateRange} from '../../../components/common';
import {ButtonProps} from '../../../components/common/Button';
import {
  useBudgetSummaryTable,
  useDeleteBudget,
  useGetCategory,
  useGetOrSaveBudget,
  useUpdateBudget,
} from '../hooks';
import {useTheme} from '../../../hooks';
import {
  AddEditBudget,
  BudgetChart,
  BudgetData,
  BudgetTable,
  DeleteBudget,
  useBudgetStyles,
  CategoryGraphView,
} from '../components';
import CategoryTransactionsSheet, {
  CategoryTransactionsDetails,
} from '../components/CategoryTransactionsSheet';
import {useFocusEffect} from '@react-navigation/native';
import {ISaveBudgetReq, ISaveBudgetRes} from '../types';
import {getMonthIndex, getMonthName} from '../../../utils/datetime';
import {scale, verticalScale} from '../../../theme/scale';
import CrashReporter from '../../../utils/crashlytics/CrashReporter';
import analyticsService from '../../../utils/analytics';
import {useGetExpensesAgainstBudget} from '../../Expenses/hooks';

interface ICategory {
  label: string;
  value: string;
}

interface IDeleteBudget {
  budgetId: string;
  categoryId: string;
  text: string;
}

export type BottomSheetType =
  | 'addEdit'
  | 'delete'
  | 'calendar'
  | 'categoryTransactions'
  | '';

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
  const [currentButtomSheet, setCurrentBottomSheet] =
    React.useState<BottomSheetType>('');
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

  const [deletableBudget, setDeletableBudget] = React.useState<IDeleteBudget>({
    budgetId: '',
    categoryId: '',
    text: '',
  });
  const [selectedCategoryTransactions, setSelectedCategoryTransactions] =
    React.useState<CategoryTransactionsDetails | null>(null);

  const {Colors} = useTheme();
  const {styles} = useBudgetStyles();
  const {getCategoriesLoading, getCategories, categories} = useGetCategory();
  const {getOrSaveBudgetLoading, getOrSaveBudget, budgetData} =
    useGetOrSaveBudget({noToast: true});
  const {updateBudgetLoading, updateBudget, setOldBudgetDetailsForAnalytics} =
    useUpdateBudget({
      budgetId: budgetData?.budget._id,
    });
  const {getChartDataLoading, getChartData, chartData} =
    useGetExpensesAgainstBudget(filterDates);
  const {getSummaryTableLoading, getSummaryTable, summaryTableDataFormatted} =
    useBudgetSummaryTable();
  const {isDeletingInProgress, deleteBudget, setBudgetDetailsForAnalytics} =
    useDeleteBudget({
      budgetId: deletableBudget.budgetId,
      categoryId: deletableBudget.categoryId,
    });

  // Log screen open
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
        tempCat.push({label: cat, value: cat}),
      );
      tempCat.push({label: 'Add New +', value: 'addNew'});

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
      onPress: () => {
        setCurrentBudget('Monthly');
        CrashReporter.logEvent('BudgetType Changed', {newType: 'Monthly'});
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
            currentBudget === 'Yearly'
              ? Colors.primaryColor
              : Colors.backgroundColor2,
        },
      ],
      textStyle: {
        color: currentBudget === 'Yearly' ? Colors.primaryColor : Colors.white,
      },
      onPress: () => {
        setCurrentBudget('Yearly');
        CrashReporter.logEvent('BudgetType Changed', {newType: 'Yearly'});
      },
    },
  ];

  const handleCloseAddEditBottomSheet = () => {
    setCurrentBottomSheet('');
    setCurrentBudgetItem({category: '', budget: ''});
    setCustomCategoryName({value: '', error: ''});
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
            // This was an edit - analytics will be handled by the useUpdateBudget hook
            // which will log budget_edited with old vs new data
            CrashReporter.logEvent('SaveBudget Success', {
              category: currentBudgetItem.category,
              budget: currentBudgetItem.budget,
              type: 'edit',
            });
          } else {
            // This was a new budget category
            const categoryName =
              currentBudgetItem.category === 'addNew'
                ? customCategoryName.value
                : currentBudgetItem.category;

            // Log budget creation analytics only for truly new categories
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

  const handleDelete = ({budgetId, categoryId, text}: IDeleteBudget) => {
    setCurrentBottomSheet('delete');
    setDeletableBudget({budgetId, categoryId, text});

    // Find the budget item to get its details for analytics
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

    CrashReporter.logEvent('DeleteBudget Opened', {budgetId, categoryId, text});
  };

  const deleteSelectedBudget = async () => {
    try {
      CrashReporter.logEvent('DeleteBudget Attempted', {
        budgetId: deletableBudget.budgetId,
        categoryId: deletableBudget.categoryId,
      });
      const {response} = await deleteBudget();
      if (response?.success) {
        await getOrSaveBudget({
          period: currentBudget,
          month: currentMonth,
          year: currentYear,
        });
        await getChartData();
        await getSummaryTable();
        setDeletableBudget({budgetId: '', categoryId: '', text: ''});
        setCurrentBottomSheet('');
        CrashReporter.logEvent('DeleteBudget Success');
      }
    } catch (error) {
      CrashReporter.logEvent('DeleteBudget Failed', {
        reason: `DeleteBudget Failed ${error}`,
      });
    }
  };

  const getBottomSheetDetails = () => {
    const returnValue = {
      text: '',
      content: <></>,
      contentHeight: verticalScale(560),
      handleClose: () => {},
    };
    switch (currentButtomSheet) {
      case 'addEdit':
        returnValue.text = currentBudgetItem._id
          ? `Update budget for ${currentBudgetItem.category}`
          : 'Set a budget';
        returnValue.handleClose = handleCloseAddEditBottomSheet;
        returnValue.contentHeight =
          currentBudgetItem.category === 'addNew'
            ? customCategoryName.error
              ? verticalScale(550)
              : verticalScale(480)
            : verticalScale(360);
        returnValue.content = (
          <AddEditBudget
            customCategoryName={customCategoryName}
            setCustomCategoryName={setCustomCategoryName}
            activeCategories={activeCategories}
            currentBudgetItem={currentBudgetItem}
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
            allowRangeSelection
            allowBackwardRangeSelect
            onDateChange={(_date, _type) => {
              // Date changes are handled directly in handleSubmit
            }}
            handleSubmit={dates => {
              setfilterDates({
                startDate: dates.startDate,
                endDate: dates.endDate,
              });
              setCurrentBottomSheet('');
              CrashReporter.logEvent('CustomDateRange Applied', dates);
            }}
          />
        );
        break;

      case 'delete':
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

      case 'categoryTransactions':
        returnValue.text = '  ';
        // returnValue.text = 'Budget Wise Categories';
        returnValue.handleClose = () => {
          setCurrentBottomSheet('');
          setSelectedCategoryTransactions(null);
        };
        returnValue.contentHeight = verticalScale(650);
        returnValue.content = (
          <CategoryTransactionsSheet
            categoryName={selectedCategoryTransactions?.category}
            budgeted={selectedCategoryTransactions?.budgeted}
            totalSpent={selectedCategoryTransactions?.totalSpent}
            transactions={selectedCategoryTransactions?.transactions || []}
          />
        );
        break;

      default:
        returnValue.text = '';
        break;
    }
    return returnValue;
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

  return (
    <Content
      headerText="Budget Tracking"
      bottomSheetTitle={getBottomSheetDetails().text}
      bottomSheetHeight={getBottomSheetDetails().contentHeight}
      bottomSheetContent={getBottomSheetDetails().content}
      showBottomSheet={currentButtomSheet !== ''}
      onCloseBottomSheet={getBottomSheetDetails().handleClose}>
      <View style={{flex: 1}}>
        <BudgetData
          loading={
            getCategoriesLoading ||
            getOrSaveBudgetLoading ||
            updateBudgetLoading ||
            isDeletingInProgress
          }
          buttons={buttons}
          showAddBtn={shouldShowAddBtn}
          onAddMore={() => {
            setCurrentBottomSheet('addEdit');
            CrashReporter.logEvent('BottomSheet Opened', {type: 'addEdit'});
          }}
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

            // Set old budget details for analytics
            setOldBudgetDetailsForAnalytics({
              category: item.name,
              amount: item.budgetedAmount,
              period: currentBudget,
            });

            CrashReporter.logEvent('BottomSheet Opened', {
              type: 'edit',
              category: item.name,
            });
          }}
          handleNext={() => {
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
          }}
          handlePrevious={() => {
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
          }}
          handleDelete={handleDelete}
        />

        {/* Default Budget vs Expenses Chart - Commented out to use CategoryGraphView instead */}
        {/* <BudgetChart
          chartData={chartData}
          filterDates={filterDates}
          setfilterDates={setfilterDates}
          getChartDataLoading={getChartDataLoading}
          handleCustomFilter={() => {
            setCurrentBottomSheet('calendar');
            CrashReporter.logEvent('BottomSheet Opened', {type: 'calendar'});
          }}
          onCategoryDrillDown={details => {
            setSelectedCategoryTransactions(details);
            setCurrentBottomSheet('categoryTransactions');
          }}
        /> */}

        {/* New Category Graph View with Toggle */}
        <CategoryGraphView
          filterDates={filterDates}
          setfilterDates={setfilterDates}
          handleCustomFilter={() => {
            setCurrentBottomSheet('calendar');
            CrashReporter.logEvent('BottomSheet Opened', {type: 'calendar'});
          }}
          onCategoryPress={details => {
            setSelectedCategoryTransactions(details);
            setCurrentBottomSheet('categoryTransactions');
          }}
        />

        <BudgetTable
          getSummaryTableLoading={getSummaryTableLoading}
          summaryTableDataFormatted={summaryTableDataFormatted}
        />
      </View>
    </Content>
  );
};

export default BudgetTrackingScreen;

// OLD IMPLEMENTATION
// import React, {useCallback} from 'react';
// import {View} from 'react-native';
// import {Content, CustomDateRange} from '../../../components/common';
// import {ButtonProps} from '../../../components/common/Button';
// import {
//   useBudgetSummaryTable,
//   useDeleteBudget,
//   useGetCategory,
//   useGetOrSaveBudget,
//   useUpdateBudget,
// } from '../hooks';
// import {useTheme} from '../../../hooks';
// import {
//   AddEditBudget,
//   BudgetChart,
//   BudgetData,
//   BudgetTable,
//   DeleteBudget,
//   useBudgetStyles,
// } from '../components';
// import {useFocusEffect} from '@react-navigation/native';
// import {ISaveBudgetReq, ISaveBudgetRes} from '../types';
// import {getMonthIndex, getMonthName} from '../../../utils/datetime';
// import {scale, verticalScale} from '../../../theme/scale';
// import CrashReporter from '../../../utils/crashlytics/CrashReporter';
// import analyticsService from '../../../utils/analytics';
// import {useGetExpensesAgainstBudget} from '../../Expenses/hooks';

// interface ICategory {
//   label: string;
//   value: string;
// }

// interface IDeleteBudget {
//   budgetId: string;
//   categoryId: string;
//   text: string;
// }

// export type BottomSheetType = 'addEdit' | 'delete' | 'calendar' | '';

// const BudgetTrackingScreen = () => {
//   const [currentBudget, setCurrentBudget] = React.useState<
//     'Monthly' | 'Yearly'
//   >('Monthly');
//   const date = new Date();
//   const [currentMonth, setCurrentMonth] = React.useState<string>(
//     getMonthName(date.getMonth()),
//   );
//   const [currentYear, setCurrentYear] = React.useState<number>(
//     date.getFullYear(),
//   );
//   const [currentButtomSheet, setCurrentBottomSheet] =
//     React.useState<BottomSheetType>('');
//   const [activeCategories, setActiveCategories] = React.useState<ICategory[]>(
//     [],
//   );
//   const [customCategoryName, setCustomCategoryName] = React.useState<{
//     value: string;
//     error: string;
//   }>({value: '', error: ''});
//   const [currentBudgetItem, setCurrentBudgetItem] = React.useState<{
//     _id?: string;
//     category: string;
//     budget: string;
//   }>({category: '', budget: ''});
//   const [filterDates, setfilterDates] = React.useState<{
//     startDate: string;
//     endDate: string;
//   }>({startDate: '', endDate: ''});

//   const [deletableBudget, setDeletableBudget] = React.useState<IDeleteBudget>({
//     budgetId: '',
//     categoryId: '',
//     text: '',
//   });

//   const {Colors} = useTheme();
//   const {styles} = useBudgetStyles();
//   const {getCategoriesLoading, getCategories, categories} = useGetCategory();
//   const {getOrSaveBudgetLoading, getOrSaveBudget, budgetData} =
//     useGetOrSaveBudget({noToast: true});
//   const {updateBudgetLoading, updateBudget, setOldBudgetDetailsForAnalytics} =
//     useUpdateBudget({
//       budgetId: budgetData?.budget._id,
//     });
//   const {getChartDataLoading, getChartData, chartData} =
//     useGetExpensesAgainstBudget(filterDates);
//   const {getSummaryTableLoading, getSummaryTable, summaryTableDataFormatted} =
//     useBudgetSummaryTable();
//   const {isDeletingInProgress, deleteBudget, setBudgetDetailsForAnalytics} =
//     useDeleteBudget({
//       budgetId: deletableBudget.budgetId,
//       categoryId: deletableBudget.categoryId,
//     });

//   // console.log('CHART =>', chartData);
//   // Log screen open
//   React.useEffect(() => {
//     CrashReporter.logEvent('BudgetTrackingScreen Opened', {
//       budgetType: currentBudget,
//       month: currentMonth,
//       year: currentYear,
//     });
//   }, []);

//   React.useEffect(() => {
//     let tempCat: ICategory[] = [];
//     if (categories?.categories.length) {
//       categories.categories.forEach(cat =>
//         tempCat.push({label: cat, value: cat}),
//       );
//       tempCat.push({label: 'Add New +', value: 'addNew'});

//       if (budgetData?.budget.categories.length) {
//         budgetData?.budget.categories.forEach(category => {
//           tempCat = tempCat.filter(item => item.value !== category.name);
//         });
//       }
//       setActiveCategories(tempCat);
//     }
//   }, [categories, budgetData]);

//   useFocusEffect(
//     useCallback(() => {
//       const formData: ISaveBudgetReq = {
//         period: currentBudget,
//         month: currentMonth,
//         year: currentYear,
//       };
//       getOrSaveBudget(formData);
//     }, [currentBudget, currentMonth, currentYear]),
//   );

//   const buttons: ButtonProps[] = [
//     {
//       label: 'Monthly',
//       withGradient: false,
//       style: [
//         styles.button,
//         {
//           borderColor:
//             currentBudget === 'Monthly'
//               ? Colors.primaryColor
//               : Colors.backgroundColor2,
//         },
//       ],
//       textStyle: {
//         color: currentBudget === 'Monthly' ? Colors.primaryColor : Colors.white,
//       },
//       onPress: () => {
//         setCurrentBudget('Monthly');
//         CrashReporter.logEvent('BudgetType Changed', {newType: 'Monthly'});
//       },
//     },
//     {
//       label: 'Yearly',
//       withGradient: false,
//       style: [
//         styles.button,
//         {
//           marginLeft: 5,
//           borderColor:
//             currentBudget === 'Yearly'
//               ? Colors.primaryColor
//               : Colors.backgroundColor2,
//         },
//       ],
//       textStyle: {
//         color: currentBudget === 'Yearly' ? Colors.primaryColor : Colors.white,
//       },
//       onPress: () => {
//         setCurrentBudget('Yearly');
//         CrashReporter.logEvent('BudgetType Changed', {newType: 'Yearly'});
//       },
//     },
//   ];

//   const handleCloseAddEditBottomSheet = () => {
//     setCurrentBottomSheet('');
//     setCurrentBudgetItem({category: '', budget: ''});
//     setCustomCategoryName({value: '', error: ''});
//     CrashReporter.logEvent('BottomSheet Closed');
//   };

//   const handleSaveBudget = async () => {
//     if (currentBudgetItem.category === 'addNew' && !customCategoryName.value) {
//       setCustomCategoryName(prevVal => ({
//         ...prevVal,
//         error: 'Please enter category name',
//       }));
//     } else {
//       try {
//         CrashReporter.logEvent('SaveBudget Attempted', {
//           category: currentBudgetItem.category,
//           budget: currentBudgetItem.budget,
//         });
//         let totalBudget = 0;
//         const budCat = budgetData?.budget.categories.length
//           ? budgetData.budget.categories
//           : [];
//         let budgetCategories: ISaveBudgetRes['budget']['categories'] = [];

//         if (currentBudgetItem._id) {
//           budCat.forEach(cat => {
//             if (cat._id === currentBudgetItem._id) {
//               cat.name =
//                 currentBudgetItem.category === 'addNew'
//                   ? customCategoryName.value
//                   : currentBudgetItem.category;
//               cat.budgetedAmount = Number(currentBudgetItem.budget);
//             }
//           });
//           budgetCategories = budCat;
//           budCat.forEach(item => (totalBudget += Number(item.budgetedAmount)));
//         } else {
//           budgetCategories = [
//             ...budCat,
//             {
//               name:
//                 currentBudgetItem.category === 'addNew'
//                   ? customCategoryName.value
//                   : currentBudgetItem.category,
//               budgetedAmount: Number(currentBudgetItem.budget),
//               actualSpent: 0,
//             },
//           ];
//           budgetCategories.forEach(
//             item => (totalBudget += Number(item.budgetedAmount)),
//           );
//         }

//         const formData = {
//           period: currentBudget,
//           month: currentMonth,
//           year: currentYear,
//           totalBudget,
//           categories: budgetCategories,
//         };
//         const data = await updateBudget(formData);

//         if (data?.success) {
//           await getOrSaveBudget({
//             period: currentBudget,
//             month: currentMonth,
//             year: currentYear,
//           });
//           await getChartData();
//           await getSummaryTable();
//           handleCloseAddEditBottomSheet();
//           if (currentBudgetItem.category === 'addNew') {
//             await getCategories();
//           }

//           // Log analytics for budget creation/update
//           if (currentBudgetItem._id) {
//             // This was an edit - analytics will be handled by the useUpdateBudget hook
//             // which will log budget_edited with old vs new data
//             CrashReporter.logEvent('SaveBudget Success', {
//               category: currentBudgetItem.category,
//               budget: currentBudgetItem.budget,
//               type: 'edit',
//             });
//           } else {
//             // This was a new budget category
//             const categoryName =
//               currentBudgetItem.category === 'addNew'
//                 ? customCategoryName.value
//                 : currentBudgetItem.category;

//             // Log budget creation analytics only for truly new categories
//             if (budgetData?.budget._id) {
//               analyticsService.logBudgetCreated(
//                 budgetData.budget._id,
//                 categoryName,
//                 Number(currentBudgetItem.budget),
//                 currentBudget,
//               );
//             }

//             CrashReporter.logEvent('SaveBudget Success', {
//               category: categoryName,
//               budget: currentBudgetItem.budget,
//               type: 'create',
//             });
//           }
//         }
//       } catch (error) {
//         CrashReporter.logEvent('SaveBudget Failed', {
//           reason: `SaveBudget Failed - ${error}`,
//         });
//       }
//     }
//   };

//   const handleDelete = ({budgetId, categoryId, text}: IDeleteBudget) => {
//     setCurrentBottomSheet('delete');
//     setDeletableBudget({budgetId, categoryId, text});

//     // Find the budget item to get its details for analytics
//     const budgetItem = budgetData?.budget.categories.find(
//       cat => cat._id === categoryId,
//     );
//     if (budgetItem) {
//       setBudgetDetailsForAnalytics({
//         category: budgetItem.name,
//         amount: budgetItem.budgetedAmount,
//         period: currentBudget,
//       });
//     }

//     CrashReporter.logEvent('DeleteBudget Opened', {budgetId, categoryId, text});
//   };

//   const deleteSelectedBudget = async () => {
//     try {
//       CrashReporter.logEvent('DeleteBudget Attempted', {
//         budgetId: deletableBudget.budgetId,
//         categoryId: deletableBudget.categoryId,
//       });
//       const {response} = await deleteBudget();
//       if (response?.success) {
//         await getOrSaveBudget({
//           period: currentBudget,
//           month: currentMonth,
//           year: currentYear,
//         });
//         await getChartData();
//         await getSummaryTable();
//         setDeletableBudget({budgetId: '', categoryId: '', text: ''});
//         setCurrentBottomSheet('');
//         CrashReporter.logEvent('DeleteBudget Success');
//       }
//     } catch (error) {
//       CrashReporter.logEvent('DeleteBudget Failed', {
//         reason: `DeleteBudget Failed ${error}`,
//       });
//     }
//   };

//   const getBottomSheetDetails = () => {
//     const returnValue = {
//       text: '',
//       content: <></>,
//       contentHeight: verticalScale(560),
//       handleClose: () => {},
//     };
//     switch (currentButtomSheet) {
//       case 'addEdit':
//         returnValue.text = currentBudgetItem._id
//           ? `Update budget for ${currentBudgetItem.category}`
//           : 'Set a budget';
//         returnValue.handleClose = handleCloseAddEditBottomSheet;
//         returnValue.contentHeight =
//           currentBudgetItem.category === 'addNew'
//             ? customCategoryName.error
//               ? verticalScale(550)
//               : verticalScale(480)
//             : verticalScale(320);
//         returnValue.content = (
//           <AddEditBudget
//             customCategoryName={customCategoryName}
//             setCustomCategoryName={setCustomCategoryName}
//             activeCategories={activeCategories}
//             currentBudgetItem={currentBudgetItem}
//             setCurrentBudgetItem={setCurrentBudgetItem}
//             handleSaveBudget={handleSaveBudget}
//             disabled={
//               !(currentBudgetItem.budget && currentBudgetItem.category) ||
//               currentBudgetItem.budget === '0' ||
//               (currentBudgetItem.category === 'addNew' &&
//                 !customCategoryName.value)
//             }
//           />
//         );
//         break;

//       case 'calendar':
//         returnValue.text = 'Select start and end date:';
//         returnValue.handleClose = () => setCurrentBottomSheet('');
//         returnValue.content = (
//           <CustomDateRange
//             allowRangeSelection
//             allowBackwardRangeSelect
//             onDateChange={(_date, _type) => {
//               // Date changes are handled directly in handleSubmit
//             }}
//             handleSubmit={dates => {
//               setfilterDates({
//                 startDate: dates.startDate,
//                 endDate: dates.endDate,
//               });
//               setCurrentBottomSheet('');
//               CrashReporter.logEvent('CustomDateRange Applied', dates);
//             }}
//           />
//         );
//         break;

//       case 'delete':
//         returnValue.text = 'Delete Budget';
//         returnValue.handleClose = () => setCurrentBottomSheet('');
//         returnValue.content = (
//           <DeleteBudget
//             text={deletableBudget.text}
//             onPress={deleteSelectedBudget}
//             setCurrentBottomSheet={setCurrentBottomSheet}
//           />
//         );
//         returnValue.contentHeight = scale(210);
//         break;

//       default:
//         returnValue.text = '';
//         break;
//     }
//     return returnValue;
//   };

//   const shouldShowAddBtn = React.useMemo(() => {
//     if (currentBudget !== 'Monthly') {
//       return false;
//     }
//     const selectedMonthIndex = getMonthIndex(currentMonth);
//     const today = new Date();
//     const currentMonthIndex = today.getMonth();
//     const currentYearValue = today.getFullYear();
//     return (
//       currentYear > currentYearValue ||
//       (currentYear === currentYearValue &&
//         selectedMonthIndex >= currentMonthIndex)
//     );
//   }, [currentBudget, currentMonth, currentYear]);

//   return (
//     <Content
//       headerText="Budget Tracking"
//       bottomSheetTitle={getBottomSheetDetails().text}
//       bottomSheetHeight={getBottomSheetDetails().contentHeight}
//       bottomSheetContent={getBottomSheetDetails().content}
//       showBottomSheet={currentButtomSheet !== ''}
//       onCloseBottomSheet={getBottomSheetDetails().handleClose}>
//       <View style={{flex: 1}}>
//         <BudgetData
//           loading={
//             getCategoriesLoading ||
//             getOrSaveBudgetLoading ||
//             updateBudgetLoading ||
//             isDeletingInProgress
//           }
//           buttons={buttons}
//           showAddBtn={shouldShowAddBtn}
//           onAddMore={() => {
//             setCurrentBottomSheet('addEdit');
//             CrashReporter.logEvent('BottomSheet Opened', {type: 'addEdit'});
//           }}
//           budgetData={budgetData}
//           headingText={
//             currentBudget === 'Monthly'
//               ? currentMonth + ' ' + currentYear
//               : currentYear.toString()
//           }
//           handleEdit={item => {
//             setCurrentBottomSheet('addEdit');
//             setCurrentBudgetItem({
//               _id: item._id,
//               category: item.name,
//               budget: item.budgetedAmount.toString(),
//             });

//             // Set old budget details for analytics
//             setOldBudgetDetailsForAnalytics({
//               category: item.name,
//               amount: item.budgetedAmount,
//               period: currentBudget,
//             });

//             CrashReporter.logEvent('BottomSheet Opened', {
//               type: 'edit',
//               category: item.name,
//             });
//           }}
//           handleNext={() => {
//             if (currentBudget === 'Monthly') {
//               const monInd = getMonthIndex(currentMonth);
//               if (monInd === 11) {
//                 setCurrentMonth(getMonthName(0));
//                 setCurrentYear(prev => prev + 1);
//               } else {
//                 setCurrentMonth(getMonthName(monInd + 1));
//               }
//             } else {
//               setCurrentYear(prev => prev + 1);
//             }
//             CrashReporter.logEvent('Month/Year Navigated Next', {
//               currentMonth,
//               currentYear,
//             });
//           }}
//           handlePrevious={() => {
//             if (currentBudget === 'Monthly') {
//               const monInd = getMonthIndex(currentMonth);
//               if (monInd === 0) {
//                 setCurrentMonth(getMonthName(11));
//                 setCurrentYear(prev => prev - 1);
//               } else {
//                 setCurrentMonth(getMonthName(monInd - 1));
//               }
//             } else {
//               setCurrentYear(prev => prev - 1);
//             }
//             CrashReporter.logEvent('Month/Year Navigated Previous', {
//               currentMonth,
//               currentYear,
//             });
//           }}
//           handleDelete={handleDelete}
//         />

//         <BudgetChart
//           chartData={chartData}
//           filterDates={filterDates}
//           setfilterDates={setfilterDates}
//           getChartDataLoading={getChartDataLoading}
//           handleCustomFilter={() => {
//             setCurrentBottomSheet('calendar');
//             CrashReporter.logEvent('BottomSheet Opened', {type: 'calendar'});
//           }}
//         />

//         <BudgetTable
//           getSummaryTableLoading={getSummaryTableLoading}
//           summaryTableDataFormatted={summaryTableDataFormatted}
//         />
//       </View>
//     </Content>
//   );
// };

// export default BudgetTrackingScreen;
