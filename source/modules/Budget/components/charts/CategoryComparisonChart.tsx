import React, {useCallback, useMemo} from 'react';
import {View, Text, StyleSheet, ScrollView} from 'react-native';
import {
  VictoryBar,
  VictoryChart,
  VictoryGroup,
  VictoryLabel,
  VictoryAxis,
  VictoryTooltip,
} from 'victory-native';
import {useBudgetStyles} from '../index';
import {useTheme} from '../../../../hooks';
import {fontScale, scale, verticalScale} from '../../../../theme/scale';
import {SCREEN_WIDTH} from '../../../../theme/layout';
import {CategoryExpenditure} from '../../../Dashboard/types';
import {
  CategoryTransaction,
  CategoryTransactionsDetails,
} from '../CategoryTransactionsSheet';
import {getComparisonChartConfig} from './victoryChartConfig';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import useGetCategoryTransactions from '../../hooks/useGetCategoryTransactions';

interface CategoryWithTransactions extends CategoryExpenditure {
  transactions?: CategoryTransaction[];
}

interface CategoryComparisonChartProps {
  budgetId?: string;
  currentMonthData: CategoryWithTransactions[];
  previousMonthData: CategoryWithTransactions[];
  onCategoryPress?: (details: CategoryTransactionsDetails) => void;
}

const CategoryComparisonChart: React.FC<CategoryComparisonChartProps> = ({
  budgetId,
  currentMonthData,
  previousMonthData,
  onCategoryPress,
}) => {
  const {Colors, Fonts} = useTheme();
  const {styles} = useBudgetStyles();
  const {getCategoryTransactions} = useGetCategoryTransactions();

  // Calculate percentage change
  const calculatePercentageChange = (
    current: number,
    previous: number,
  ): number => {
    if (!previous || previous === 0) return current > 0 ? 100 : 0;
    return ((current - previous) / previous) * 100;
  };

  // Prepare comparison bar chart data
  const handleCategoryPress = useCallback(
    async (item: CategoryWithTransactions) => {
      // Don't do anything if onCategoryPress is not provided
      if (!onCategoryPress) {
        return;
      }

      if (!budgetId || !item.categoryId) {
        // Fallback to empty transactions if budgetId or categoryId is missing
        onCategoryPress({
          category: item.category,
          budgeted: item.budgeted || 0,
          totalSpent: item.totalSpent || 0,
          transactions: item.transactions || [],
        });
        return;
      }

      // Fetch real transactions from API
      const result = await getCategoryTransactions(budgetId, item.categoryId);

      if (result && result.transactions.length > 0) {
        onCategoryPress({
          category: result.categoryName || item.category,
          budgeted: result.budgetedAmount || item.budgeted || 0,
          totalSpent: result.actualSpent || item.totalSpent || 0,
          transactions: result.transactions,
        });
      } else {
        // Fallback to empty transactions if API call fails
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

  // Create a map for easy lookup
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

  // Generate dummy data when no data is available
  const dummyComparisonData = useMemo(() => {
    return [
      {category: 'Groceries', totalSpent: 0, budgeted: 0, categoryId: 'dummy-1'},
      {category: 'Utilities', totalSpent: 0, budgeted: 0, categoryId: 'dummy-2'},
      {category: 'Transportation', totalSpent: 0, budgeted: 0, categoryId: 'dummy-3'},
      {category: 'Dining', totalSpent: 0, budgeted: 0, categoryId: 'dummy-4'},
      {category: 'Shopping', totalSpent: 0, budgeted: 0, categoryId: 'dummy-5'},
    ];
  }, []);

  // Prepare Victory chart data for current month
  const currentMonthVictoryData = useMemo(() => {
    const dataToUse = currentMonthData && currentMonthData.length > 0 
      ? currentMonthData 
      : dummyComparisonData;

    return dataToUse.map((item: CategoryWithTransactions) => {
      const currentSpent = item.totalSpent || 0;
      const currentBudget = item.budgeted || 0;
      const previousItem = previousMonthMap.get(
        item.categoryId || item.category,
      );
      const previousBudget = previousItem?.budgeted || 0;

      // Calculate percentage change: Current month budget compared to previous month budget
      // Formula: ((currentBudget - previousBudget) / previousBudget) * 100
      // If budgets are the same (including both 0), show 0% with stable indicator
      let percentageChange: number;
      if (currentBudget === previousBudget) {
        percentageChange = 0;
      } else {
        percentageChange = calculatePercentageChange(
          currentBudget,
          previousBudget,
        );
      }

      // Handle long category names
      let label = item.category;
      if (label.length > 10) {
        const midPoint = Math.ceil(label.length / 2);
        const spaceIndex = label.lastIndexOf(' ', midPoint);
        if (spaceIndex > 0) {
          label = label.substring(0, spaceIndex) + '...';
        } else {
          label = label.substring(0, midPoint) + '...';
        }
      }

      let changeText: string;
      let changeColor: string;
      if (percentageChange > 0) {
        changeText = `▲${Math.abs(percentageChange).toFixed(0)}%`;
        changeColor = Colors.primaryColor || 'rgb(59, 145, 153)';
      } else if (percentageChange < 0) {
        changeText = `-${Math.abs(percentageChange).toFixed(0)}%`;
        changeColor = Colors.lightRed || '#FF6B6B';
      } else {
        changeText = '0%';
        changeColor = Colors.orange || '#FF7B01';
      }

      // For empty state (dummy data), set y to 0 to ensure clean empty graph
      // For real data with 0 spent, use 0.01 to avoid VictoryBar NaN issues
      const isDummyData = !currentMonthData || currentMonthData.length === 0;
      const yValue = isDummyData ? 0 : (currentSpent === 0 ? 0.01 : currentSpent);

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
    // Get current month categories for alignment
    const dataToUse = currentMonthData && currentMonthData.length > 0 
      ? currentMonthData 
      : dummyComparisonData;

    return dataToUse.map((item: CategoryWithTransactions) => {
      // Look up the previous month value for this category
      const previousItem = previousMonthMap.get(
        item.categoryId || item.category,
      );

      // Use previous month data if available
      const previousSpent = previousItem?.totalSpent || 0;
      const previousBudget = previousItem?.budgeted || 0;
      const currentBudget = item.budgeted || 0;

      // Calculate percentage change: Previous month budget compared to current month budget
      // Formula: ((previousBudget - currentBudget) / currentBudget) * 100
      // This shows how much the previous month budget changed relative to current month
      // If budgets are the same (including both 0), show 0% with stable indicator
      let percentageChange: number;
      if (previousBudget === currentBudget) {
        percentageChange = 0;
      } else {
        percentageChange = calculatePercentageChange(
          previousBudget,
          currentBudget,
        );
      }

      // Handle long category names (same as current month)
      let label = item.category;
      if (label.length > 10) {
        const midPoint = Math.ceil(label.length / 2);
        const spaceIndex = label.lastIndexOf(' ', midPoint);
        if (spaceIndex > 0) {
          label = label.substring(0, spaceIndex) + '...';
        } else {
          label = label.substring(0, midPoint) + '...';
        }
      }

      // Determine change text and color (same as current month)
      let changeText: string;
      let changeColor: string;
      if (percentageChange > 0) {
        changeText = `▲${Math.abs(percentageChange).toFixed(0)}%`;
        changeColor = Colors.primaryColor || 'rgb(59, 145, 153)';
      } else if (percentageChange < 0) {
        changeText = `-${Math.abs(percentageChange).toFixed(0)}%`;
        changeColor = Colors.lightRed || '#FF6B6B';
      } else {
        changeText = '0%';
        changeColor = Colors.orange || '#FF7B01';
      }

      // For empty state (dummy data), set y to 0 to ensure clean empty graph
      // For real data with 0 spent, use 0.01 to avoid VictoryBar NaN issues
      const isDummyData = !currentMonthData || currentMonthData.length === 0;
      const yValue = isDummyData ? 0 : (previousSpent === 0 ? 0.01 : previousSpent);

      return {
        x: label || item.category,
        y: yValue,
        y0: 0, // Explicitly set y0 to avoid NaN when y === y0
        percentageChange,
        changeText,
        changeColor,
        originalItem: previousItem || item, // Use previous item if available
      };
    });
  }, [currentMonthData, previousMonthMap, Colors, dummyComparisonData]);

  const maxValue = useMemo(() => {
    // If no real data, use default max value for empty state
    if (!currentMonthData || currentMonthData.length === 0) {
      return 1000;
    }
    
    const allValues: number[] = [];
    currentMonthVictoryData.forEach((item: any) => {
      if (item.y && item.y > 0) allValues.push(item.y);
    });
    previousMonthVictoryData.forEach((item: any) => {
      if (item.y && item.y > 0) allValues.push(item.y);
    });
    if (allValues.length === 0) return 1000;
    const maxVal = Math.max(...allValues);
    // Round up to nearest 100 for clean y-axis increments
    if (maxVal > 0) {
      const rounded = Math.ceil(maxVal * 1.2 / 100) * 100;
      return rounded > 0 ? rounded : 1000;
    }
    return 1000;
  }, [currentMonthVictoryData, previousMonthVictoryData, currentMonthData]);

  // Get chart configuration from shared config
  const chartConfig = useMemo(
    () => getComparisonChartConfig(Colors, Fonts, maxValue),
    [Colors, Fonts, maxValue],
  );

  // Dynamic padding based on number of items
  const domainPaddingX = useMemo((): [number, number] => {
    const itemCount = currentMonthVictoryData?.length || 0;
    // if (itemCount <= 5) {
    //   // For 1-3 items, more left padding for better spacing, more right padding to keep bars on the left
    //   return [scale(50), scale(180)];
    // }
    // For more items, use balanced padding
    return [scale(50), scale(25)];
  }, [currentMonthVictoryData]);

  // Calculate chart width based on number of categories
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
  const CHART_HEIGHT = verticalScale(280);

  // Create event handler for bar press - only if onCategoryPress is provided
  const createBarPressHandler = useCallback(
    () => ({
      target: 'data' as const,
      eventHandlers: {
        onPress: () => {
          return [
            {
              target: 'data' as const,
              mutation: (props: any) => {
                const item = props.datum?.originalItem;
                if (item && onCategoryPress) {
                  handleCategoryPress(item);
                }
              },
            },
          ];
        },
      },
    }),
    [handleCategoryPress, onCategoryPress],
  );

  // console.log(
  //   'Current Month =>',
  //   currentMonthVictoryData,
  //   'Previous Month =>',
  //   previousMonthVictoryData,
  // );

  return (
    <View>
      {/* Comparison Bar Chart - Always show chart with axes */}
      <View style={comparisonStyles.chartWrapper}>
        <ScrollView
          horizontal
          bounces={false}
          nestedScrollEnabled={true}
          alwaysBounceHorizontal={false}
          style={comparisonStyles.scrollView}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={comparisonStyles.scrollContent}>
          <VictoryChart
            width={chartWidth}
            height={CHART_HEIGHT}
            domainPadding={{
              x: domainPaddingX,
              y: chartConfig.domainPadding.y,
            }}
            domain={{y: [0, maxValue]}}
            padding={chartConfig.padding}>
            {/* Y-Axis */}
            <VictoryAxis
              dependentAxis
              tickFormat={chartConfig.yAxis.tickFormat}
              style={chartConfig.yAxis.style}
            />

            {/* X-Axis */}
            <VictoryAxis
              tickFormat={chartConfig.xAxis.tickFormat}
              style={chartConfig.xAxis.style}
            />

            <VictoryGroup offset={chartConfig.bar.offset}>
              {/* Previous Month Bar (Teal) */}
              <VictoryBar
                data={previousMonthVictoryData}
                barWidth={chartConfig.bar.width}
                cornerRadius={4}
                style={{
                  data: {
                    fill: Colors.primaryColor,
                    opacity: hasRealData ? 1 : 0, // Hide bars when showing dummy data
                  },
                }}
                labels={({datum}: any) => (hasRealData ? datum.changeText : '') || ''}
                labelComponent={
                  <VictoryLabel
                    dy={chartConfig.label.dy}
                    style={{
                      fill: ({datum}: any) =>
                        datum.changeColor || Colors.primaryColor,
                      ...Fonts.font400,
                      ...Fonts.sz8,
                    }}
                  />
                }
                animate={chartConfig.animation}
              />

              {/* Current Month Bar */}
              <VictoryBar
                data={currentMonthVictoryData}
                barWidth={chartConfig.bar.width}
                cornerRadius={4}
                style={{
                  data: {
                    fill: Colors.backgroundColor2,
                    opacity: hasRealData ? 1 : 0, // Hide bars when showing dummy data
                  },
                }}
                labels={({datum}: any) => (hasRealData ? datum.changeText : '') || ''}
                labelComponent={
                  <VictoryLabel
                    dy={chartConfig.label.dy}
                    style={{
                      fill: ({datum}: any) =>
                        datum.changeColor || Colors.backgroundColor2,
                      ...Fonts.font400,
                      ...Fonts.sz8,
                    }}
                  />
                }
                animate={chartConfig.animation}
              />
            </VictoryGroup>
          </VictoryChart>
        </ScrollView>
      </View>

      {/* Legend */}
      <Text style={comparisonStyles.statusLabel}>status</Text>
      <View style={comparisonStyles.legendRow}>
        <View style={styles.legend}>
          <View
            style={[
              styles.legendBox,
              {backgroundColor: Colors.primaryColor || 'rgb(59, 145, 153)'},
            ]}
          />
          <Text style={styles.legendText}>Increase</Text>
        </View>
        <View style={styles.legend}>
          <View
            style={[
              styles.legendBox,
              {backgroundColor: Colors.orange || '#FF7B01'},
            ]}
          />
          <Text style={styles.legendText}>Stable</Text>
        </View>
        <View style={styles.legend}>
          <FontAwesome
            name="caret-down"
            size={scale(18)}
            color={Colors.lightRed}
          />
          <Text style={styles.legendText}>Decrease</Text>
        </View>
      </View>
    </View>
  );
};

const comparisonStyles = StyleSheet.create({
  chartWrapper: {
    // marginTop: verticalScale(10),
    width: '100%',
  },
  scrollView: {
    flexGrow: 0,
    width: '100%',
  },
  scrollContent: {
    paddingRight: scale(10),
    flexGrow: 0,
  },
  changeLabelText: {
    fontSize: 10,
    fontWeight: '500',
  },
  legendRow: {
    marginTop: scale(5),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-evenly',
    flexWrap: 'wrap',
  },
  statusLabel: {
    color: '#FFFFFF',
    fontSize: fontScale(14),
    fontWeight: '500',
  },
});

export default CategoryComparisonChart;
