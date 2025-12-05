import React, { useCallback, useEffect } from 'react';
import useApi from '../../../hooks/useApi';
import { CategoryExpenditure } from '../../Dashboard/types';
import useToast from '../../../hooks/useToast';

interface BudgetChartCategory {
  categoryId: string;
  name: string;
  budgetedAmount: number;
  actualSpent: number;
  remaining: number;
  percentageSpent: number;
  healthStatus: string;
  healthIndicator: string;
}

interface BudgetChartDataResponse {
  success: boolean;
  message: string;
  data: {
    budgetId: string;
    period: string;
    totalBudget: number;
    totalSpent: number;
    totalRemaining: number;
    categories: BudgetChartCategory[];
    summary: {
      overallHealth: string;
      categoriesAtRisk: number;
      categoriesOverBudget: number;
    };
  };
}

interface UseGetBudgetChartDataProps {
  budgetId: string | undefined;
}

const useGetBudgetChartData = ({ budgetId }: UseGetBudgetChartDataProps) => {
  const [categoryData, setCategoryData] = React.useState<CategoryExpenditure[]>(
    [],
  );
  const { loading: getChartDataLoading, makeApiCall } = useApi({
    url: '/auth/budget/chart-data',
    method: 'GET',
  });
  const { showToast } = useToast();

  // Fetch data when budgetId changes
  useEffect(() => {
    setCategoryData([]);
    if (!budgetId) {
      return;
    }

    const fetchData = async () => {
      try {
        const { response, error } = await makeApiCall<
          undefined,
          BudgetChartDataResponse
        >(undefined, `/auth/budget/chart-data?budgetId=${budgetId}`);

        if (response?.success && response.data) {
          const mappedData: CategoryExpenditure[] = response.data.categories.map(
            cat => ({
              category: cat.name,
              categoryId: cat.categoryId,
              budgeted: cat.budgetedAmount,
              totalSpent: cat.actualSpent,
              ids: [],
            }),
          );
          setCategoryData(mappedData);
        } else if (error) {
          setCategoryData([]);
        } else {
          setCategoryData([]);
        }
      } catch (error: any) {
        setCategoryData([]);
      }
    };

    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [budgetId]);

  const getChartData = useCallback(async (budgetIdParam?: string) => {
    const idToUse = budgetIdParam || budgetId;
    if (!idToUse) {
      setCategoryData([]);
      return;
    }

    // Clear data before refetching to ensure loader shows
    setCategoryData([]);

    try {
      const { response, error } = await makeApiCall<
        undefined,
        BudgetChartDataResponse
      >(undefined, `/auth/budget/chart-data?budgetId=${idToUse}`);

      if (response?.success && response.data) {
        const mappedData: CategoryExpenditure[] = response.data.categories.map(
          cat => ({
            category: cat.name,
            categoryId: cat.categoryId,
            budgeted: cat.budgetedAmount,
            totalSpent: cat.actualSpent,
            ids: [],
          }),
        );
        setCategoryData(mappedData);
      } else if (error) {
        showToast('error', error.message || 'Failed to fetch chart data');
        setCategoryData([]);
      } else {
        setCategoryData([]);
      }
    } catch (error: any) {
      showToast('error', error.message || 'Failed to fetch chart data');
      setCategoryData([]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [budgetId]);

  return {
    categoryData,
    getChartData,
    getChartDataLoading,
  };
};

export default useGetBudgetChartData;