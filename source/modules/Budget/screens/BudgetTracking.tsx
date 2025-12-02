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
    editingTransaction,
    editingTransactionAmount,
    setEditingTransactionAmount,
    editingTransactionCategory,
    setEditingTransactionCategory,
    editingTransactionCustomCategory,
    setEditingTransactionCustomCategory,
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
    handleSaveTransaction,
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

  // Note: Chart data is automatically fetched when budgetId changes via hooks' useEffect
  // Manual refetch is handled in controller after budget operations

  // Get bottom sheet configuration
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
    editingTransaction: editingTransaction as any,
    editingTransactionAmount,
    setEditingTransactionAmount,
    editingTransactionCategory,
    setEditingTransactionCategory,
    editingTransactionCustomCategory,
    setEditingTransactionCustomCategory,
    setCurrentBottomSheet,
    handleCloseAddEditBottomSheet,
    handleSaveBudget,
    handleCloseCategoryTransactions,
    handleCustomDateRangeSubmit,
    deleteSelectedBudget,
    handleEditBudgetFromTransactions,
    handleRefreshCategoryTransactions,
    handleEditTransaction: handleEditTransaction as any,
    handleSaveTransaction: handleSaveTransaction as any,
    handleCancelEditTransaction,
    budgetId: budgetData?.budget._id,
  });

  return (
    <Content
      headerText="Budget Tracking"
      bottomSheetTitle={bottomSheetConfig.text}
      bottomSheetHeight={bottomSheetConfig.contentHeight}
      bottomSheetContent={bottomSheetConfig.content}
      showBottomSheet={currentButtomSheet !== ''}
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
        />

        <BudgetTable
          budgetId={budgetData?.budget._id}
          getSummaryTableLoading={getSummaryTableLoading}
          summaryTableDataFormatted={summaryTableDataFormatted}
        />
      </View>
    </Content>
  );
};

export default BudgetTrackingScreen;
