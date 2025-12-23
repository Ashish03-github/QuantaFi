import { useCallback, useMemo } from 'react';
import { useTheme } from '../../../hooks';
import { SCREEN_WIDTH } from '../../../theme/layout';
import { CategoryExpenditure } from '../../Dashboard/types';
import {
  CategoryTransaction,
  CategoryTransactionsDetails,
} from '../components/CategoryTransactionsSheet';
import { getComparisonChartConfig } from '../components/charts/victoryChartConfig';
import useGetCategoryTransactions from './useGetCategoryTransactions';

export interface CategoryWithTransactions extends CategoryExpenditure {
  transactions?: CategoryTransaction[];
}

interface UseCategoryComparisonChartProps {
  budgetId?: string;
  currentMonthData: CategoryWithTransactions[];
  previousMonthData: CategoryWithTransactions[];
  onCategoryPress?: (details: CategoryTransactionsDetails) => void;
}

interface VictoryDataPoint {
  x: string;
  y: number;
  y0?: number;
  percentageChange: number;
  changeText: string;
  changeColor: string;
  originalItem: CategoryWithTransactions;
}

const calculatePercentageChange = (
  current: number,
  previous: number,
): number => {
  if (!previous || previous === 0) return current > 0 ? 100 : 0;
  return ((current - previous) / previous) * 100;
};

const formatCategoryLabel = (category: string): string => {
  if (category.length > 10) {
    const midPoint = Math.ceil(category.length / 2);
    const spaceIndex = category.lastIndexOf(' ', midPoint);
    if (spaceIndex > 0) {
      return category.substring(0, spaceIndex) + '...';
    } else {
      return category.substring(0, midPoint) + '...';
    }
  }
  return category;
};

const getChangeTextAndColor = (
  percentageChange: number,
  primaryColor: string,
  lightRed: string,
  orange: string,
): { changeText: string; changeColor: string } => {
  if (percentageChange > 0) {
    return {
      changeText: `▲${Math.abs(percentageChange).toFixed(0)}%`,
      changeColor: primaryColor || 'rgb(59, 145, 153)',
    };
  } else if (percentageChange < 0) {
    return {
      changeText: `-${Math.abs(percentageChange).toFixed(0)}%`,
      changeColor: lightRed || '#FF6B6B',
    };
  } else {
    return {
      changeText: '0%',
      changeColor: orange || '#FF7B01',
    };
  }
};

const useCategoryComparisonChart = ({
  budgetId,
  currentMonthData,
  previousMonthData,
  onCategoryPress,
}: UseCategoryComparisonChartProps) => {
  const { Colors, Fonts } = useTheme();
  const { getCategoryTransactions } = useGetCategoryTransactions();

  const handleCategoryPress = useCallback(
    async (item: CategoryWithTransactions) => {
      if (!onCategoryPress) {
        return;
      }

      if (!budgetId || !item.categoryId) {
        onCategoryPress({
          category: item.category,
          budgeted: item.budgeted || 0,
          totalSpent: item.totalSpent || 0,
          transactions: item.transactions || [],
        });
        return;
      }

      const result = await getCategoryTransactions(budgetId, item.categoryId);

      if (result && result.transactions.length > 0) {
        onCategoryPress({
          category: result.categoryName || item.category,
          budgeted: result.budgetedAmount || item.budgeted || 0,
          totalSpent: result.actualSpent || item.totalSpent || 0,
          transactions: result.transactions,
        });
      } else {
        onCategoryPress({
          category: item.category,
          budgeted: item.budgeted || 0,
          totalSpent: item.totalSpent || 0,
          transactions: item.transactions || [],
        });
      }
    },
    [budgetId, onCategoryPress, getCategoryTransactions],
  );

  const previousMonthMap = useMemo(() => {
    const map = new Map<string, CategoryWithTransactions>();
    if (!previousMonthData || previousMonthData.length === 0) {
      return map;
    }

    previousMonthData.forEach((item: CategoryWithTransactions) => {
      map.set(item.categoryId || item.category, item);
    });
    return map;
  }, [previousMonthData]);

  const dummyComparisonData: CategoryWithTransactions[] = useMemo(() => {
    return [
      {
        category: 'Groceries',
        totalSpent: 0,
        budgeted: 0,
        categoryId: 'dummy-1',
        ids: [],
      },
      {
        category: 'Utilities',
        totalSpent: 0,
        budgeted: 0,
        categoryId: 'dummy-2',
        ids: [],
      },
      {
        category: 'Transportation',
        totalSpent: 0,
        budgeted: 0,
        categoryId: 'dummy-3',
        ids: [],
      },
      { category: 'Dining', totalSpent: 0, budgeted: 0, categoryId: 'dummy-4', ids: [] },
      { category: 'Shopping', totalSpent: 0, budgeted: 0, categoryId: 'dummy-5', ids: [] },
    ];
  }, []);

  const currentMonthVictoryData = useMemo(() => {
    const dataToUse =
      currentMonthData && currentMonthData.length > 0
        ? currentMonthData
        : dummyComparisonData;

    return dataToUse.map((item: CategoryWithTransactions): VictoryDataPoint => {
      const currentBudget = item.budgeted || 0;
      const previousItem = previousMonthMap.get(
        item.categoryId || item.category,
      );
      const previousBudget = previousItem?.budgeted || 0;

      let percentageChange: number;
      if (currentBudget === previousBudget) {
        percentageChange = 0;
      } else {
        percentageChange = calculatePercentageChange(
          currentBudget,
          previousBudget,
        );
      }

      const label = formatCategoryLabel(item.category);
      const { changeText, changeColor } = getChangeTextAndColor(
        percentageChange,
        Colors.primaryColor || 'rgb(59, 145, 153)',
        Colors.lightRed || '#FF6B6B',
        Colors.orange || '#FF7B01',
      );

      const isDummyData = !currentMonthData || currentMonthData.length === 0;
      const yValue = isDummyData
        ? 0
        : currentBudget === 0
          ? 0.01
          : currentBudget;

      return {
        x: label || item.category,
        y: yValue,
        percentageChange,
        changeText,
        changeColor,
        originalItem: item,
      };
    });
  }, [currentMonthData, previousMonthMap, Colors, dummyComparisonData]);

  const previousMonthVictoryData = useMemo(() => {
    const dataToUse =
      currentMonthData && currentMonthData.length > 0
        ? currentMonthData
        : dummyComparisonData;

    return dataToUse.map((item: CategoryWithTransactions): VictoryDataPoint => {
      const previousItem = previousMonthMap.get(
        item.categoryId || item.category,
      );

      const previousBudget = previousItem?.budgeted || 0;
      const previousToPreviousBudget = 0;

      let percentageChange: number;
      if (previousBudget === previousToPreviousBudget) {
        percentageChange = 0;
      } else {
        percentageChange = calculatePercentageChange(
          previousBudget,
          previousToPreviousBudget,
        );
      }

      const label = formatCategoryLabel(item.category);
      const { changeText, changeColor } = getChangeTextAndColor(
        percentageChange,
        Colors.primaryColor || 'rgb(59, 145, 153)',
        Colors.lightRed || '#FF6B6B',
        Colors.orange || '#FF7B01',
      );

      const isDummyData = !currentMonthData || currentMonthData.length === 0;
      const yValue = isDummyData
        ? 0
        : previousBudget === 0
          ? 0.01
          : previousBudget;

      const fallbackPreviousItem: CategoryWithTransactions = {
        category: item.category,
        categoryId: item.categoryId,
        totalSpent: 0,
        budgeted: 0,
        ids: [],
      };

      return {
        x: label || item.category,
        y: yValue,
        y0: 0,
        percentageChange,
        changeText,
        changeColor,
        originalItem: previousItem || fallbackPreviousItem,
      };
    });
  }, [currentMonthData, previousMonthMap, Colors, dummyComparisonData]);

  const maxValue = useMemo(() => {
    if (!currentMonthData || currentMonthData.length === 0) {
      return 1000;
    }

    const allValues: number[] = [];
    currentMonthVictoryData.forEach((item: VictoryDataPoint) => {
      if (item.y && item.y > 0) allValues.push(item.y);
    });
    previousMonthVictoryData.forEach((item: VictoryDataPoint) => {
      if (item.y && item.y > 0) allValues.push(item.y);
    });
    if (allValues.length === 0) return 1000;
    const maxVal = Math.max(...allValues);
    if (maxVal > 0) {
      const rounded = Math.ceil((maxVal * 1.2) / 100) * 100;
      return rounded > 0 ? rounded : 1000;
    }
    return 1000;
  }, [currentMonthVictoryData, previousMonthVictoryData, currentMonthData]);

  const chartConfig = useMemo(
    () => getComparisonChartConfig(Colors, Fonts, maxValue),
    [Colors, Fonts, maxValue],
  );

  const chartWidth = useMemo(() => {
    const categoryCount = currentMonthVictoryData.length;
    if (categoryCount === 0) return SCREEN_WIDTH;
    const totalPadding = chartConfig.padding.left + chartConfig.padding.right;
    const availableWidth = SCREEN_WIDTH - totalPadding;
    const widthPerCategory = availableWidth / 3;
    const calculatedWidth = categoryCount * widthPerCategory + totalPadding;
    if (categoryCount <= 3) {
      return SCREEN_WIDTH;
    }
    return calculatedWidth;
  }, [currentMonthVictoryData.length, chartConfig]);

  const hasRealData = currentMonthData && currentMonthData.length > 0;

  return {
    handleCategoryPress,
    currentMonthVictoryData,
    previousMonthVictoryData,
    maxValue,
    chartConfig,
    chartWidth,
    hasRealData,
    Colors,
    Fonts,
  };
};

export default useCategoryComparisonChart;

