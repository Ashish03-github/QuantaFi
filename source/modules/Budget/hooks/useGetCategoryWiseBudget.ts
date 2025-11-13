import React, {useCallback, useMemo} from 'react';
import useApi from '../../../hooks/useApi';
import {CategoryExpenditure, CategoryExpenditureResponse} from '../../Dashboard/types';
import useToast from '../../../hooks/useToast';
import {useFocusEffect} from '@react-navigation/native';

interface UseGetCategoryWiseBudgetProps {
  startDate: string;
  endDate: string;
  currentChartData: string;
}

const useGetCategoryWiseBudget = ({
  startDate,
  endDate,
  currentChartData,
}: UseGetCategoryWiseBudgetProps) => {
  const [categoryData, setCategoryData] = React.useState<CategoryExpenditure[]>([]);
  const {loading: getCategoryDataLoading, makeApiCall} = useApi({
    url: '/auth/category-wise-spent',
    method: 'GET',
  });
  const {showToast} = useToast();

  // Calculate months in range for multi-month periods
  const monthsInRange = useMemo(() => {
    if (!startDate || !endDate) return [];
    
    const start = new Date(startDate);
    const end = new Date(endDate);
    const months: Array<{month: string; year: number}> = [];
    
    const current = new Date(start);
    while (current <= end) {
      months.push({
        month: current.toLocaleString('default', {month: 'long'}),
        year: current.getFullYear(),
      });
      current.setMonth(current.getMonth() + 1);
    }
    
    return months;
  }, [startDate, endDate]);

  const getCategoryData = async () => {
    if (!startDate || !endDate) {
      setCategoryData([]);
      return;
    }

    try {
      // For single month or 30 days, fetch directly
      if (currentChartData === '30days' || monthsInRange.length === 1) {
        const month = monthsInRange[0]?.month || new Date(startDate).toLocaleString('default', {month: 'long'});
        const year = monthsInRange[0]?.year || new Date(startDate).getFullYear();
        
        const {response, error} = await makeApiCall<undefined, CategoryExpenditureResponse>(
          undefined,
          `/auth/category-wise-spent?month=${month}&year=${year}`
        );

        if (response?.success) {
          setCategoryData(response.data);
        } else if (error) {
          showToast('error', error.message);
          setCategoryData([]);
        } else {
          setCategoryData([]);
        }
      } else {
        // For multi-month periods, fetch all months and aggregate common categories
        const categoryMap = new Map<string, {
          category: string;
          categoryId: string;
          budgeted: number;
          totalSpent: number;
          ids: string[];
        }>();

        // Fetch data for each month
        const promises = monthsInRange.map(({month, year}) =>
          makeApiCall<undefined, CategoryExpenditureResponse>(
            undefined,
            `/auth/category-wise-spent?month=${month}&year=${year}`
          )
        );

        const responses = await Promise.all(promises);

        // Aggregate data - sum spending and budget across months for common categories
        responses.forEach(({response}) => {
          if (response?.success && response.data) {
            response.data.forEach(item => {
              const key = item.categoryId || item.category;
              const existing = categoryMap.get(key);
              
              if (existing) {
                existing.budgeted += item.budgeted;
                existing.totalSpent += item.totalSpent;
                existing.ids = [...existing.ids, ...item.ids];
              } else {
                categoryMap.set(key, {
                  category: item.category,
                  categoryId: item.categoryId,
                  budgeted: item.budgeted,
                  totalSpent: item.totalSpent,
                  ids: item.ids,
                });
              }
            });
          }
        });

        // Convert map to array - sum budgets and spending across all months for comparison
        const aggregatedData: CategoryExpenditure[] = Array.from(categoryMap.values()).map(item => ({
          category: item.category,
          categoryId: item.categoryId,
          budgeted: item.budgeted, // Total budget across all months
          totalSpent: item.totalSpent, // Total spent across all months
          ids: item.ids,
        }));

        setCategoryData(aggregatedData);
      }
    } catch (error: any) {
      showToast('error', error.message || 'Failed to fetch category data');
      setCategoryData([]);
    }
  };

  useFocusEffect(
    useCallback(() => {
      if (startDate && endDate) {
        getCategoryData();
      }
    }, [startDate, endDate, currentChartData]),
  );

  return {
    categoryData,
    getCategoryData,
    getCategoryDataLoading,
  };
};

export default useGetCategoryWiseBudget;

