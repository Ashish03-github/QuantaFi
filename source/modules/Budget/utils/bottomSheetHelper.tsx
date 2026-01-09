import React from 'react';
import {CustomDateRange} from '../../../components/common';
import {AddEditBudget, DeleteBudget} from '../components';
import CategoryTransactionsSheet, {
  CategoryTransaction,
  CategoryTransactionsDetails,
} from '../components/CategoryTransactionsSheet';
import {AddEditExpense} from '../../Expenses/components';
import {scale, verticalScale} from '../../../theme/scale';
import {
  BottomSheetType,
  IDeleteBudget,
  IBudgetItem,
  ICustomCategoryName,
  ICategoryDropdown,
  IReasonForUpdate,
} from '../types';

interface BottomSheetConfig {
  text: string;
  content: JSX.Element | JSX.Element[];
  contentHeight: number;
  handleClose: () => void;
}

interface BottomSheetHelperParams {
  currentButtomSheet: BottomSheetType;
  currentBudgetItem: IBudgetItem;
  customCategoryName: ICustomCategoryName;
  setCustomCategoryName: React.Dispatch<
    React.SetStateAction<ICustomCategoryName>
  >;
  reasonForUpdate: IReasonForUpdate;
  setReasonForUpdate: React.Dispatch<React.SetStateAction<IReasonForUpdate>>;
  activeCategories: ICategoryDropdown[];
  allCategories: ICategoryDropdown[];
  setCurrentBudgetItem: React.Dispatch<React.SetStateAction<IBudgetItem>>;
  originalBudgetAmount: number;
  deletableBudget: IDeleteBudget;
  selectedCategoryTransactions: CategoryTransactionsDetails | null;
  currentExpenseItem: {
    _id?: string;
    category: string;
    expense: string;
    merchant?: string;
  };
  setCurrentExpenseItem: React.Dispatch<React.SetStateAction<{
    _id?: string;
    category: string;
    expense: string;
    merchant?: string;
  }>>;
  merchantError: string;
  setMerchantError: React.Dispatch<React.SetStateAction<string>>;
  originalExpenseAmount: number;
  setCurrentBottomSheet: React.Dispatch<React.SetStateAction<BottomSheetType>>;
  handleCloseAddEditBottomSheet: () => void;
  handleSaveBudget: () => void;
  handleCloseCategoryTransactions: () => void;
  handleCustomDateRangeSubmit: (dates: {
    startDate: string;
    endDate: string;
  }) => void;
  deleteSelectedBudget: () => void;
  handleEditBudgetFromTransactions: () => void;
  handleRefreshCategoryTransactions: () => void;
  handleEditTransaction: (transaction: CategoryTransaction) => void;
  handleSaveTransaction: () => void;
  handleCancelEditTransaction: () => void;
  budgetId?: string;
}

export const getBottomSheetDetails = (
  params: BottomSheetHelperParams,
): BottomSheetConfig => {
  const {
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
    selectedCategoryTransactions,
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
    handleEditTransaction,
    handleSaveTransaction,
    handleCancelEditTransaction,
    budgetId,
  } = params;

  const returnValue: BottomSheetConfig = {
    text: '',
    content: <></>,
    contentHeight: verticalScale(560),
    handleClose: () => {},
  };

  switch (currentButtomSheet) {
    case 'addEdit':
      returnValue.text = currentBudgetItem._id ? 'Edit Budget' : 'Set a budget';
      returnValue.handleClose = handleCloseAddEditBottomSheet;
      returnValue.contentHeight =
        currentBudgetItem.category === 'addNew'
          ? customCategoryName.error
            ? verticalScale(480)
            : verticalScale(450)
          : verticalScale(400);
      returnValue.content = (
        <AddEditBudget
          activeCategories={activeCategories}
          currentBudgetItem={currentBudgetItem}
          customCategoryName={customCategoryName}
          setCustomCategoryName={setCustomCategoryName}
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
      returnValue.handleClose = handleCloseCategoryTransactions;
      returnValue.content = (
        <CustomDateRange
          allowRangeSelection
          allowBackwardRangeSelect
          onDateChange={(_date, _type) => {
            // Date changes are handled directly in handleSubmit
          }}
          handleSubmit={handleCustomDateRangeSubmit}
        />
      );
      break;

    case 'delete':
      returnValue.text = 'Delete Budget';
      returnValue.handleClose = handleCloseCategoryTransactions;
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
      returnValue.text = 'Budget Wise Categories';
      returnValue.contentHeight = verticalScale(650);
      returnValue.handleClose = handleCloseCategoryTransactions;
      returnValue.content = (
        <CategoryTransactionsSheet
          onEditTransaction={handleEditTransaction}
          onSaveTransaction={handleSaveTransaction}
          onRefresh={handleRefreshCategoryTransactions}
          onEditBudget={handleEditBudgetFromTransactions}
          budgeted={selectedCategoryTransactions?.budgeted}
          categoryName={selectedCategoryTransactions?.category}
          totalSpent={selectedCategoryTransactions?.totalSpent}
          transactions={selectedCategoryTransactions?.transactions || []}
        />
      );
      break;

    case 'editTransaction':
      returnValue.text = `Update expenses for ${currentExpenseItem.category}`;
      returnValue.handleClose = handleCancelEditTransaction;
      returnValue.contentHeight = verticalScale(400);
      returnValue.content = (
        <AddEditExpense
          activeCategories={allCategories}
          currentExpenseItem={currentExpenseItem}
          setCurrentExpenseItem={setCurrentExpenseItem}
          handleSaveExpense={handleSaveTransaction}
          merchantError={merchantError}
          originalAmount={originalExpenseAmount}
          disabled={
            !(currentExpenseItem.expense && currentExpenseItem.category) ||
            currentExpenseItem.expense === '0'
          }
        />
      );
      break;

    default:
      returnValue.text = '';
      break;
  }

  return returnValue;
};
