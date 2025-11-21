import React, {useCallback, useEffect} from 'react';
import useApi from '../../../hooks/useApi';
import {CategoryExpenditure} from '../../Dashboard/types';
import useToast from '../../../hooks/useToast';
import {useFocusEffect} from '@react-navigation/native';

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

const useGetBudgetChartData = ({budgetId}: UseGetBudgetChartDataProps) => {
  const [categoryData, setCategoryData] = React.useState<CategoryExpenditure[]>(
    [],
  );
  const {loading: getChartDataLoading, makeApiCall} = useApi({
    url: '/auth/budget/chart-data',
    method: 'GET',
  });
  const {showToast} = useToast();

  // Fetch data when budgetId changes
  useEffect(() => {
    if (!budgetId) {
      setCategoryData([]);
      return;
    }

    const fetchData = async () => {
      try {
        const {response, error} = await makeApiCall<
          undefined,
          BudgetChartDataResponse
        >(undefined, `/auth/budget/chart-data?budgetId=${budgetId}`);

        if (response?.success && response.data) {
          console.log('useGetBudgetChartData - API Response:', response.data);
          console.log('useGetBudgetChartData - Categories:', response.data.categories);
          
          // Map the API response to CategoryExpenditure format
          const mappedData: CategoryExpenditure[] = response.data.categories.map(
            cat => ({
              category: cat.name,
              categoryId: cat.categoryId,
              budgeted: cat.budgetedAmount,
              totalSpent: cat.actualSpent,
              ids: [], // API doesn't provide transaction IDs in this response
            }),
          );
          
          console.log('useGetBudgetChartData - Mapped Data:', mappedData);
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
    };

    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [budgetId]); // Only depend on budgetId - makeApiCall and showToast are stable

  // Also refetch on screen focus
  useFocusEffect(
    useCallback(() => {
      if (!budgetId) {
        setCategoryData([]);
        return;
      }

      const fetchData = async () => {
        try {
          const {response, error} = await makeApiCall<
            undefined,
            BudgetChartDataResponse
          >(undefined, `/auth/budget/chart-data?budgetId=${budgetId}`);

          if (response?.success && response.data) {
            // Map the API response to CategoryExpenditure format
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
      };

      fetchData();
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [budgetId]), // Only depend on budgetId - makeApiCall and showToast are stable
  );

  const getChartData = useCallback(async () => {
    if (!budgetId) {
      setCategoryData([]);
      return;
    }

    try {
      const {response, error} = await makeApiCall<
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
  }, [budgetId]); // Only depend on budgetId - makeApiCall and showToast are stable

  return {
    categoryData,
    getChartData,
    getChartDataLoading,
  };
};

export default useGetBudgetChartData;

