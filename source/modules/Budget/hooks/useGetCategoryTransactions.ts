import React, {useCallback} from 'react';
import useApi from '../../../hooks/useApi';
import useToast from '../../../hooks/useToast';
import {CategoryTransaction} from '../components/CategoryTransactionsSheet';

interface CategoryTransactionResponse {
  success: boolean;
  message: string;
  data: {
    categoryId: string;
    categoryName: string;
    budgetedAmount: number;
    actualSpent: number;
    remaining: number;
    transactionCount: number;
    transactions: Array<{
      transactionId: string;
      type: string;
      amount: number;
      date: string;
      merchantName: string | null;
      name: string;
      category: string;
      subcategory: string | null;
      accountName: string;
      institutionName: string | null;
      pending: boolean;
      canEdit: boolean;
      editableFields: string[];
      notes: string | null;
    }>;
    pagination: {
      currentPage: number;
      totalPages: number;
      totalItems: number;
      hasNext: boolean;
      hasPrevious: boolean;
    };
    summary: {
      runningTotal: number;
      budgetRemaining: number;
      averageTransaction: number;
      largestTransaction: number;
      smallestTransaction: number;
    };
  };
}

const useGetCategoryTransactions = () => {
  const [transactions, setTransactions] = React.useState<CategoryTransaction[]>(
    [],
  );
  const [categoryName, setCategoryName] = React.useState<string>('');
  const [budgetedAmount, setBudgetedAmount] = React.useState<number>(0);
  const [actualSpent, setActualSpent] = React.useState<number>(0);
  const [loading, setLoading] = React.useState<boolean>(false);

  const {makeApiCall} = useApi({
    url: '/auth/budget',
    method: 'GET',
  });
  const {showToast} = useToast();

  const getCategoryTransactions = useCallback(
    async (budgetId: string, categoryId: string) => {
      if (!budgetId || !categoryId) {
        setTransactions([]);
        setCategoryName('');
        setBudgetedAmount(0);
        setActualSpent(0);
        return {
          transactions: [],
          categoryName: '',
          budgetedAmount: 0,
          actualSpent: 0,
        };
      }

      setLoading(true);
      try {
        const {response, error} = await makeApiCall<
          undefined,
          CategoryTransactionResponse
        >(
          undefined,
          `/auth/budget/${budgetId}/categories/${categoryId}/transactions`,
        );

        if (response?.success && response.data) {
          // Map API response to CategoryTransaction format
          const mappedTransactions: CategoryTransaction[] =
            response.data.transactions.map(transaction => ({
              id: transaction.transactionId,
              merchant: transaction.merchantName || transaction.name || 'Unknown',
              amount: transaction.amount,
              date: transaction.date,
              tag: transaction.category || transaction.subcategory || 'General',
              category: transaction.category,
              subcategory: transaction.subcategory,
            }));

          setTransactions(mappedTransactions);
          setCategoryName(response.data.categoryName);
          setBudgetedAmount(response.data.budgetedAmount);
          setActualSpent(response.data.actualSpent);

          return {
            transactions: mappedTransactions,
            categoryName: response.data.categoryName,
            budgetedAmount: response.data.budgetedAmount,
            actualSpent: response.data.actualSpent,
          };
        } else if (error) {
          showToast('error', error.message || 'Failed to fetch transactions');
          setTransactions([]);
          setCategoryName('');
          setBudgetedAmount(0);
          setActualSpent(0);
          return {
            transactions: [],
            categoryName: '',
            budgetedAmount: 0,
            actualSpent: 0,
          };
        } else {
          setTransactions([]);
          setCategoryName('');
          setBudgetedAmount(0);
          setActualSpent(0);
          return {
            transactions: [],
            categoryName: '',
            budgetedAmount: 0,
            actualSpent: 0,
          };
        }
      } catch (error: any) {
        showToast('error', error.message || 'Failed to fetch transactions');
        setTransactions([]);
        setCategoryName('');
        setBudgetedAmount(0);
        setActualSpent(0);
        return {
          transactions: [],
          categoryName: '',
          budgetedAmount: 0,
          actualSpent: 0,
        };
      } finally {
        setLoading(false);
      }
    },
    [makeApiCall, showToast],
  );

  return {
    transactions,
    categoryName,
    budgetedAmount,
    actualSpent,
    loading,
    getCategoryTransactions,
  };
};

export default useGetCategoryTransactions;

