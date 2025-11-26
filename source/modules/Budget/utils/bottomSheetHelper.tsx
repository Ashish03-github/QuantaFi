import React from 'react';
import {CustomDateRange} from '../../../components/common';
import {
  AddEditBudget,
  DeleteBudget,
} from '../components';
import CategoryTransactionsSheet, {
  CategoryTransaction,
  CategoryTransactionsDetails,
} from '../components/CategoryTransactionsSheet';
import EditTransactionSheet from '../components/EditTransactionSheet';
import {scale, verticalScale} from '../../../theme/scale';
import {
  BottomSheetType,
  IDeleteBudget,
  IBudgetItem,
  ICustomCategoryName,
  ICategoryDropdown,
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
  setCustomCategoryName: React.Dispatch<React.SetStateAction<ICustomCategoryName>>;
  activeCategories: ICategoryDropdown[];
  setCurrentBudgetItem: React.Dispatch<React.SetStateAction<IBudgetItem>>;
  originalBudgetAmount: number;
  deletableBudget: IDeleteBudget;
  selectedCategoryTransactions: CategoryTransactionsDetails | null;
  editingTransaction: CategoryTransaction | null;
  editingTransactionAmount: string;
  setEditingTransactionAmount: React.Dispatch<React.SetStateAction<string>>;
  setCurrentBottomSheet: React.Dispatch<React.SetStateAction<BottomSheetType>>;
  handleCloseAddEditBottomSheet: () => void;
  handleSaveBudget: () => void;
  handleCloseCategoryTransactions: () => void;
  handleCustomDateRangeSubmit: (dates: {startDate: string; endDate: string}) => void;
  deleteSelectedBudget: () => void;
  handleEditBudgetFromTransactions: () => void;
  handleRefreshCategoryTransactions: () => void;
  handleEditTransaction: (transaction: CategoryTransaction) => void;
  handleSaveTransaction: (transaction: CategoryTransaction, newAmount: number) => void;
  handleSaveEditingTransaction: () => void;
  handleCancelEditTransaction: () => void;
}

export const getBottomSheetDetails = (
  params: BottomSheetHelperParams,
): BottomSheetConfig => {
  const {
    currentButtomSheet,
    currentBudgetItem,
    customCategoryName,
    setCustomCategoryName,
    activeCategories,
    setCurrentBudgetItem,
    originalBudgetAmount,
    deletableBudget,
    selectedCategoryTransactions,
    editingTransaction,
    editingTransactionAmount,
    setEditingTransactionAmount,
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
    handleSaveEditingTransaction,
    handleCancelEditTransaction,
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
            ? verticalScale(580)
            : verticalScale(520)
          : verticalScale(460);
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
      returnValue.handleClose = handleCloseCategoryTransactions;
      returnValue.contentHeight = verticalScale(650);
      returnValue.content = (
        <CategoryTransactionsSheet
          categoryName={selectedCategoryTransactions?.category}
          budgeted={selectedCategoryTransactions?.budgeted}
          totalSpent={selectedCategoryTransactions?.totalSpent}
          transactions={selectedCategoryTransactions?.transactions || []}
          onEditBudget={handleEditBudgetFromTransactions}
          onRefresh={handleRefreshCategoryTransactions}
          onEditTransaction={handleEditTransaction}
          onSaveTransaction={handleSaveTransaction}
        />
      );
      break;

    case 'editTransaction':
      returnValue.text = 'Edit Budget';
      returnValue.handleClose = handleCancelEditTransaction;
      returnValue.contentHeight = verticalScale(320);
      returnValue.content = editingTransaction ? (
        <EditTransactionSheet
          transaction={editingTransaction}
          categoryName={selectedCategoryTransactions?.category}
          currentAmount={editingTransactionAmount}
          setCurrentAmount={setEditingTransactionAmount}
          onSave={handleSaveEditingTransaction}
          onCancel={handleCancelEditTransaction}
          disabled={
            !editingTransactionAmount || Number(editingTransactionAmount) <= 0
          }
        />
      ) : (
        <></>
      );
      break;

    default:
      returnValue.text = '';
      break;
  }

  return returnValue;
};

