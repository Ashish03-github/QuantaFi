import React, { useCallback, useEffect } from 'react';
import useApi from '../../../hooks/useApi';
import { CategoryExpenditure } from '../../Dashboard/types';
import useToast from '../../../hooks/useToast';
import { useFocusEffect } from '@react-navigation/native';

interface ComparisonCategory {
  categoryId: string;
  categoryName: string;
  currentMonth: {
    budgetedAmount: number;
    actualSpent: number;
    remaining: number;
    percentageSpent: number;
    healthStatus: string;
  };
  previousMonth: {
    budgetedAmount: number;
    actualSpent: number;
    remaining: number;
    percentageSpent: number;
    healthStatus: string;
  };
  comparison: {
    budgetChange: number;
    budgetPercentageChange: number;
    spendingChange: number;
    spendingPercentageChange: number;
    budgetTrend: string;
    spendingTrend: string;
    isSignificantBudgetChange: boolean;
    isSignificantSpendingChange: boolean;
  };
}

interface BudgetComparisonResponse {
  success: boolean;
  message: string;
  data: {
    currentMonth: {
      period: string;
      monthLabel: string;
      totalBudget: number;
      totalSpent: number;
    };
    previousMonth: {
      period: string;
      monthLabel: string;
      totalBudget: number;
      totalSpent: number;
    };
    categories: ComparisonCategory[];
    summary: {
      totalBudgetChange: number;
      totalBudgetPercentageChange: number;
      totalSpendingChange: number;
      totalSpendingPercentageChange: number;
      categoriesWithIncreasedBudget: number;
      categoriesWithDecreasedBudget: number;
      categoriesWithIncreasedSpending: number;
      categoriesWithDecreasedSpending: number;
      categoriesWithNoChange: number;
    };
  };
}

interface UseGetBudgetComparisonDataProps {
  budgetId: string | undefined;
}

const useGetBudgetComparisonData = ({
  budgetId,
}: UseGetBudgetComparisonDataProps) => {
  const [currentMonthData, setCurrentMonthData] = React.useState<
    CategoryExpenditure[]
  >([]);
  const [previousMonthData, setPreviousMonthData] = React.useState<
    CategoryExpenditure[]
  >([]);
  const [monthLabels, setMonthLabels] = React.useState<{
    current: string;
    previous: string;
  }>({ current: '', previous: '' });
  const [isLoading, setIsLoading] = React.useState(false);
  const isLoadingRef = React.useRef(false);
  const hasFetchedRef = React.useRef(false);

  const { loading: getComparisonDataLoading, makeApiCall } = useApi({
    url: '/auth/budget/compare-categories',
    method: 'GET',
  });
  const { showToast } = useToast();

  // Transform API response to CategoryExpenditure format
  const transformData = useCallback(
    (response: BudgetComparisonResponse | undefined) => {
      if (!response?.success || !response.data) {
        return {
          currentMonth: [],
          previousMonth: [],
          monthLabels: { current: '', previous: '' },
        };
      }

      const currentMonth: CategoryExpenditure[] = response.data.categories.map(
        cat => ({
          category: cat.categoryName,
          categoryId: cat.categoryId,
          budgeted: cat.currentMonth.budgetedAmount,
          totalSpent: cat.currentMonth.actualSpent,
          ids: [],
        }),
      );

      const previousMonth: CategoryExpenditure[] = response.data.categories.map(
        cat => ({
          category: cat.categoryName,
          categoryId: cat.categoryId,
          budgeted: cat.previousMonth.budgetedAmount,
          totalSpent: cat.previousMonth.actualSpent,
          ids: [],
        }),
      );

      return {
        currentMonth,
        previousMonth,
        monthLabels: {
          current: response.data.currentMonth.monthLabel,
          previous: response.data.previousMonth.monthLabel,
        },
      };
    },
    [],
  );

  // Fetch data when budgetId changes or on screen focus
  const fetchComparisonData = useCallback(
    async (showErrorToast = false) => {
      if (!budgetId) {
        setCurrentMonthData([]);
        setPreviousMonthData([]);
        setMonthLabels({ current: '', previous: '' });
        setIsLoading(false);
        isLoadingRef.current = false;
        return;
      }

      // Prevent duplicate calls if already loading
      if (isLoadingRef.current) return;

      setIsLoading(true);
      isLoadingRef.current = true;
      try {
        const { response, error } = await makeApiCall<
          undefined,
          BudgetComparisonResponse
        >(undefined, `/auth/budget/compare-categories?budgetId=${budgetId}`);

        if (response?.success && response.data) {
          const transformed = transformData(response);
          setCurrentMonthData(transformed.currentMonth);
          setPreviousMonthData(transformed.previousMonth);
          setMonthLabels(transformed.monthLabels);
          hasFetchedRef.current = true;
        } else if (error) {
          if (showErrorToast) {
            showToast(
              'error',
              error.message || 'Failed to fetch comparison data',
            );
          }
          setCurrentMonthData([]);
          setPreviousMonthData([]);
          setMonthLabels({ current: '', previous: '' });
        } else {
          setCurrentMonthData([]);
          setPreviousMonthData([]);
          setMonthLabels({ current: '', previous: '' });
        }
      } catch (error: any) {
        if (showErrorToast) {
          showToast('error', error.message || 'Failed to fetch comparison data');
        }
        setCurrentMonthData([]);
        setPreviousMonthData([]);
        setMonthLabels({ current: '', previous: '' });
      } finally {
        setIsLoading(false);
        isLoadingRef.current = false;
      }
    },
    [budgetId, makeApiCall, transformData, showToast],
  );

  // Reset state and fetch data when budgetId changes
  useEffect(() => {
    setCurrentMonthData([]);
    setPreviousMonthData([]);
    setMonthLabels({ current: '', previous: '' });

    // Reset refs when budgetId changes
    hasFetchedRef.current = false;
    isLoadingRef.current = false;
    setIsLoading(false);

    if (!budgetId) {
      return;
    }

    // Fetch data for the new budgetId
    fetchComparisonData(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [budgetId]);

  // Also refetch on screen focus (only if we already have fetched data once)
  useFocusEffect(
    useCallback(() => {
      if (budgetId && !isLoadingRef.current && hasFetchedRef.current) {
        // Only refetch if we've already fetched once (prevents duplicate call on initial mount)
        fetchComparisonData(false);
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [budgetId]),
  );

  const getComparisonData = useCallback(async () => {
    await fetchComparisonData(true);
  }, [fetchComparisonData]);

  return {
    currentMonthData,
    previousMonthData,
    monthLabels,
    getComparisonData,
    getComparisonDataLoading: isLoading || getComparisonDataLoading,
  };
};

export default useGetBudgetComparisonData;

