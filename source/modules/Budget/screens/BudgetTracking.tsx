import React, {useCallback} from 'react';
import {View} from 'react-native';
import {useFocusEffect} from '@react-navigation/native';
import {Content} from '../../../components/common';
import {ButtonProps} from '../../../components/common/Button';
import {useTheme} from '../../../hooks';
import {
  BudgetData,
  BudgetTable,
  useBudgetStyles,
  CategoryGraphView,
} from '../components';
import {useBudgetController} from '../controllers';
import {getBottomSheetDetails} from '../utils';

const BudgetTrackingScreen = () => {
  const {Colors} = useTheme();
  const {styles} = useBudgetStyles();

  const {
    // State
    currentBudget,
    currentMonth,
    currentYear,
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
    originalBudgetAmount,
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

    // Loading states
    getCategoriesLoading,
    getOrSaveBudgetLoading,
    updateBudgetLoading,
    getBudgetChartDataLoading,
    getComparisonDataLoading,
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
    handleCategoryPress,
    handleCategoryLongPress,
    handleEditTransaction,
    handleSaveTransaction: handleSaveTransaction,
    handleCancelEditTransaction,
    handleBudgetTypeChange,
    handleOpenAddBudget,
    handleOpenCustomFilter,
    handleCustomDateRangeSubmit,
    handleCloseCategoryTransactions,
    handleEditBudgetFromTransactions,
    handleRefreshCategoryTransactions,

    // Functions
    getChartData,
    getComparisonData,
  } = useBudgetController();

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
      onPress: () => handleBudgetTypeChange('Monthly'),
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
      onPress: () => handleBudgetTypeChange('Yearly'),
    },
  ];

  const bottomSheetConfig = getBottomSheetDetails({
    currentButtomSheet,
    currentBudgetItem,
    customCategoryName,
    setCustomCategoryName,
    reasonForUpdate,
    setReasonForUpdate,
    activeCategories,
    allCategories,
    setCurrentBudgetItem,
    originalBudgetAmount,
    deletableBudget,
    selectedCategoryTransactions: selectedCategoryTransactions as any,
    currentExpenseItem,
    setCurrentExpenseItem,
    merchantError,
    setMerchantError,
    originalExpenseAmount,
    setCurrentBottomSheet,
    handleCloseAddEditBottomSheet,
    handleSaveBudget,
    handleCloseCategoryTransactions,
    handleCustomDateRangeSubmit,
    deleteSelectedBudget,
    handleEditBudgetFromTransactions,
    handleRefreshCategoryTransactions,
    handleEditTransaction: handleEditTransaction as any,
    handleSaveTransaction,
    handleCancelEditTransaction,
    budgetId: budgetData?.budget._id,
  });

  return (
    <Content
      containerPadding={0}
      headerText="Budget Tracking"
      bottomSheetTitle={bottomSheetConfig.text}
      showBottomSheet={currentButtomSheet !== ''}
      bottomSheetContent={bottomSheetConfig.content}
      bottomSheetHeight={bottomSheetConfig.contentHeight}
      onCloseBottomSheet={bottomSheetConfig.handleClose}>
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
          onAddMore={handleOpenAddBudget}
          budgetData={budgetData}
          headingText={
            currentBudget === 'Monthly'
              ? currentMonth + ' ' + currentYear
              : currentYear.toString()
          }
          handleEdit={handleEdit}
          handleNext={handleNext}
          handlePrevious={handlePrevious}
          handleDelete={handleDelete}
        />

        {/* Category Graph View with Toggle */}
        <CategoryGraphView
          filterDates={filterDates}
          budgetId={budgetData?.budget._id}
          setfilterDates={setfilterDates}
          handleCustomFilter={handleOpenCustomFilter}
          onCategoryPress={handleCategoryPress}
          onCategoryLongPress={handleCategoryLongPress}
          budgetChartData={budgetChartData}
          comparisonCurrentMonthData={comparisonCurrentMonthData}
          comparisonPreviousMonthData={comparisonPreviousMonthData}
          getBudgetChartDataLoading={getBudgetChartDataLoading}
          getComparisonDataLoading={getComparisonDataLoading}
          getComparisonData={getComparisonData}
        />

        <BudgetTable
          budgetData={budgetData}
          getSummaryTableLoading={getSummaryTableLoading}
          summaryTableDataFormatted={summaryTableDataFormatted}
        />
      </View>
    </Content>
  );
};

export default BudgetTrackingScreen;
