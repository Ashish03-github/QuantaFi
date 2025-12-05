import React from 'react';
import useApi from '../../../hooks/useApi';
import useToast from '../../../hooks/useToast';
import { useFocusEffect } from '@react-navigation/native';
import { useCallback } from 'react';

export interface IBudgetHistoryEntry {
  _id: string;
  category: string;
  oldBudget: number;
  newBudget: number;
  reason?: string;
  date: string;
  netChange: number;
}

export interface IBudgetHistoryResponse {
  success: boolean;
  message: string;
  history: IBudgetHistoryEntry[];
}

interface UseBudgetHistoryProps {
  budgetId: string | undefined;
}

const useBudgetHistory = ({ budgetId }: UseBudgetHistoryProps) => {
  const [budgetHistory, setBudgetHistory] = React.useState<IBudgetHistoryEntry[]>([]);
  const { loading: getBudgetHistoryLoading, makeApiCall } = useApi({
    url: '/auth/budget-history/budget',
    method: 'GET',
  });
  const { showToast } = useToast();

  const getBudgetHistory = useCallback(async () => {
    if (!budgetId) {
      setBudgetHistory([]);
      return;
    }

    // Use dynamic URL with budgetId in the path
    const { response, error } = await makeApiCall<undefined, IBudgetHistoryResponse>(
      undefined,
      `/auth/budget-history/budget/${budgetId}?page=1&limit=20`,
      // `/auth/budget-history/budget/${budgetId}?page=1&limit=20`,
    );
    // console.log('Budget History API response:', response, 'error:', error);

    if (response?.success) {
      setBudgetHistory(response.history || []);
      return response;
    }

    if (!response?.success && response?.message) {
      // showToast('error', response.message);
      setBudgetHistory([]);
      return response;
    }
    if (error) {
      // For now, use mock data if API fails
      // In production, you might want to show an error toast
      // const mockData: IBudgetHistoryEntry[] = [
      //   {
      //     _id: '1',
      //     category: 'Groceries',
      //     oldBudget: 400,
      //     newBudget: 500,
      //     reason: 'Summer price hike',
      //     date: '2024-06-05T10:22:00Z',
      //     netChange: 100,
      //   },
      //   {
      //     _id: '2',
      //     category: 'Utilities',
      //     oldBudget: 150,
      //     newBudget: 180,
      //     date: '2024-06-02T08:15:00Z',
      //     netChange: 30,
      //   },
      //   {
      //     _id: '3',
      //     category: 'Dining Out',
      //     oldBudget: 255,
      //     newBudget: 225,
      //     date: '2024-05-23T14:40:00Z',
      //     netChange: -25,
      //   },
      //   {
      //     _id: '4',
      //     category: 'Groceries',
      //     oldBudget: 350,
      //     newBudget: 400,
      //     reason: 'Higher grocery costs',
      //     date: '2024-05-11T11:05:00Z',
      //     netChange: 50,
      //   },
      //   {
      //     _id: '5',
      //     category: 'Utilities',
      //     oldBudget: 120,
      //     newBudget: 150,
      //     date: '2024-05-01T09:32:00Z',
      //     netChange: 30,
      //   },
      //   {
      //     _id: '6',
      //     category: 'Utilities',
      //     oldBudget: 120,
      //     newBudget: 150,
      //     date: '2024-05-01T09:32:00Z',
      //     netChange: 30,
      //   },
      //   {
      //     _id: '7',
      //     category: 'Utilities',
      //     oldBudget: 120,
      //     newBudget: 150,
      //     date: '2024-05-01T09:32:00Z',
      //     netChange: 30,
      //   },
      // ];
      // setBudgetHistory(mockData);
    }
  }, [budgetId, makeApiCall, showToast]);

  // Fetch data when budgetId changes
  React.useEffect(() => {
    if (budgetId) {
      getBudgetHistory();
    } else {
      setBudgetHistory([]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [budgetId]);

  // Also refetch on screen focus
  useFocusEffect(
    useCallback(() => {
      if (budgetId) {
        getBudgetHistory();
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [budgetId]),
  );

  return { getBudgetHistoryLoading, getBudgetHistory, budgetHistory };
};

export default useBudgetHistory;

