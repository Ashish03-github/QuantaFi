import React, {useCallback, useMemo} from 'react';
import {View, Text, StyleSheet, ScrollView} from 'react-native';
import {
  VictoryBar,
  VictoryChart,
  VictoryGroup,
  VictoryLabel,
  VictoryAxis,
} from 'victory-native';
import {useBudgetStyles} from './index';
import {useTheme} from '../../../hooks';
import {fontScale, scale, verticalScale} from '../../../theme/scale';
import {SCREEN_WIDTH} from '../../../theme/layout';
import {CategoryExpenditure} from '../../Dashboard/types';
import {
  CategoryTransaction,
  CategoryTransactionsDetails,
} from './CategoryTransactionsSheet';
import {getComparisonChartConfig} from './victoryChartConfig';
import FontAwesome from 'react-native-vector-icons/FontAwesome';

interface CategoryWithTransactions extends CategoryExpenditure {
  transactions?: CategoryTransaction[];
}

interface CategoryComparisonChartProps {
  currentMonthData: CategoryWithTransactions[];
  previousMonthData: CategoryWithTransactions[];
  onCategoryPress?: (details: CategoryTransactionsDetails) => void;
}

const CategoryComparisonChart: React.FC<CategoryComparisonChartProps> = ({
  currentMonthData,
  previousMonthData,
  onCategoryPress,
}) => {
  const {Colors, Fonts} = useTheme();
  const {styles} = useBudgetStyles();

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
    (item: CategoryWithTransactions) => {
      onCategoryPress?.({
        category: item.category,
        budgeted: item.budgeted || 0,
        totalSpent: item.totalSpent || 0,
        transactions: item.transactions || [],
      });
    },
    [onCategoryPress],
  );

  // Create a map for easy lookup
  const previousMonthMap = useMemo(() => {
    const map = new Map<string, CategoryWithTransactions>();

    // Use dummy data if previousMonthData is empty
    // Previous month values - different from current to show visual differences
    // Showing 3 categories by default, others will be scrollable
    const dataToUse =
      !previousMonthData || previousMonthData.length === 0
        ? [
            {
              category: 'Groceries',
              totalSpent: 350, // Previous month: 350, Budget: 500 → -30% (under budget)
              budgeted: 500,
            },
            {
              category: 'Housing',
              totalSpent: 550, // Previous month: 550, Budget: 450 → +22% (over budget)
              budgeted: 450,
            },
            {
              category: 'Transportation',
              totalSpent: 420, // Previous month: 420, Budget: 500 → -16% (under budget)
              budgeted: 500,
            },
          ]
        : previousMonthData;

    dataToUse.forEach((item: CategoryWithTransactions | any) => {
      map.set(item.categoryId || item.category, item);
    });
    return map;
  }, [previousMonthData]);

  // Prepare Victory chart data for current month
  const currentMonthVictoryData = useMemo(() => {
    // Use dummy data if currentMonthData is empty
    // Current month values - different from previous month to show visual differences
    // Showing 3 categories by default, others will be scrollable
    const dataToUse =
      !currentMonthData || currentMonthData.length === 0
        ? [
            {
              category: 'Groceries',
              totalSpent: 500, // Current: 500, Previous: 350 → +43% increase
              budgeted: 500,
            },
            {
              category: 'Housing',
              totalSpent: 450, // Current: 450, Previous: 550 → -18% decrease
              budgeted: 450,
            },
            {
              category: 'Transportation',
              totalSpent: 480, // Current: 480, Previous: 420 → +14% increase
              budgeted: 500,
            },
            {
              category: 'Rent',
              totalSpent: 680,
              budgeted: 600,
            },
          ]
        : currentMonthData;

    return dataToUse.map((item: CategoryWithTransactions | any) => {
      const currentSpent = item.totalSpent || 0;
      const previousItem = previousMonthMap.get(
        item.categoryId || item.category,
      );
      const previousSpent = previousItem?.totalSpent || 0;

      const percentageChange = calculatePercentageChange(
        currentSpent,
        previousSpent,
      );

      // Handle long category names
      let label = item.category;
      if (label.length > 10) {
        const midPoint = Math.ceil(label.length / 2);
        const spaceIndex = label.lastIndexOf(' ', midPoint);
        if (spaceIndex > 0) {
          label =
            label.substring(0, spaceIndex) +
            '\n' +
            label.substring(spaceIndex + 1);
        } else {
          label =
            label.substring(0, midPoint) + '-\n' + label.substring(midPoint);
        }
      }

      // Determine change text and color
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

      return {
        x: label || item.category,
        y: currentSpent || 0,
        percentageChange,
        changeText,
        changeColor,
        originalItem: item,
      };
    });
  }, [currentMonthData, previousMonthMap, Colors]);

  // Prepare Victory chart data for previous month
  // Note: This must use the same categories as currentMonthVictoryData for proper alignment
  const previousMonthVictoryData = useMemo(() => {
    // Get current month categories for alignment
    const currentCategories =
      !currentMonthData || currentMonthData.length === 0
        ? [
            {
              category: 'Groceries',
              totalSpent: 500,
              budgeted: 500,
            },
            {
              category: 'Housing',
              totalSpent: 450,
              budgeted: 450,
            },
            {
              category: 'Transportation',
              totalSpent: 480,
              budgeted: 500,
            },
            {
              category: 'Rent',
              totalSpent: 680,
              budgeted: 600,
            },
          ]
        : currentMonthData;

    return currentCategories.map((item: CategoryWithTransactions | any) => {
      // Look up the previous month value for this category
      const previousItem = previousMonthMap.get(
        item.categoryId || item.category,
      );

      // Use previous month data if available, otherwise use fallback
      const previousSpent = previousItem?.totalSpent || 0;
      const previousBudgeted = previousItem?.budgeted || 0;

      // Calculate percentage change: (actual spending - budgeted) / budgeted * 100
      // For previous month, compare actual spending vs budgeted amount
      const percentageChange = calculatePercentageChange(
        previousSpent,
        previousBudgeted,
      );

      // Handle long category names (same as current month)
      let label = previousItem?.category || item.category;
      if (label.length > 10) {
        const midPoint = Math.ceil(label.length / 2);
        const spaceIndex = label.lastIndexOf(' ', midPoint);
        if (spaceIndex > 0) {
          label =
            label.substring(0, spaceIndex) +
            '\n' +
            label.substring(spaceIndex + 1);
        } else {
          label =
            label.substring(0, midPoint) + '-\n' + label.substring(midPoint);
        }
      }

      // Determine change text and color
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

      return {
        x: label || previousItem?.category || item.category,
        y: previousSpent || 0,
        percentageChange,
        changeText,
        changeColor,
        originalItem: previousItem || item, // Use previous item if available
      };
    });
  }, [currentMonthData, previousMonthMap, Colors]);

  const maxValue = useMemo(() => {
    const allValues: number[] = [];
    currentMonthVictoryData.forEach((item: any) => {
      if (item.y) allValues.push(item.y);
    });
    previousMonthVictoryData.forEach((item: any) => {
      if (item.y) allValues.push(item.y);
    });
    if (allValues.length === 0) return 1000;
    const maxVal = Math.max(...allValues);
    return maxVal > 0 ? Math.ceil(maxVal * 1.2) : 1000;
  }, [currentMonthVictoryData, previousMonthVictoryData]);

  // Get chart configuration from shared config
  const chartConfig = useMemo(
    () => getComparisonChartConfig(Colors, Fonts, maxValue),
    [Colors, Fonts, maxValue],
  );

  // Calculate chart width based on number of categories
  // Default: 3 categories should be visible on screen, others are scrollable
  const chartWidth = useMemo(() => {
    const categoryCount = currentMonthVictoryData.length;
    if (categoryCount === 0) return SCREEN_WIDTH;

    // Calculate total padding
    const totalPadding = chartConfig.padding.left + chartConfig.padding.right;

    // Calculate width per category so that 3 categories fit on screen
    const availableWidth = SCREEN_WIDTH - totalPadding;
    const widthPerCategory = availableWidth / 3; // 3 categories visible by default

    // Calculate total chart width based on actual number of categories
    const calculatedWidth = categoryCount * widthPerCategory + totalPadding;

    // For 3 or fewer categories, use screen width (no scrolling needed)
    // For more than 3 categories, use calculated width (enables scrolling)
    if (categoryCount <= 3) {
      return SCREEN_WIDTH;
    }

    // Return calculated width which will be larger than screen width for >3 categories
    return calculatedWidth;
  }, [currentMonthVictoryData.length, chartConfig]);

  // Create event handler for bar press
  const createBarPressHandler = useCallback(
    () => ({
      target: 'data' as const,
      eventHandlers: {
        onPress: () => {
          return [
            {
              target: 'data' as const,
              mutation: (props: any) => {
                const item = props.datum.originalItem;
                if (item) {
                  handleCategoryPress(item);
                }
              },
            },
          ];
        },
      },
    }),
    [handleCategoryPress],
  );

  return (
    <View>
      {/* Comparison Bar Chart */}
      {currentMonthVictoryData && currentMonthVictoryData.length > 0 ? (
        <View style={comparisonStyles.chartWrapper}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={comparisonStyles.scrollContent}
            style={comparisonStyles.scrollView}
            nestedScrollEnabled={true}
            bounces={false}
            alwaysBounceHorizontal={false}>
            <VictoryChart
              width={chartWidth}
              domainPadding={chartConfig.domainPadding}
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

              {/* Grouped Bars */}
              <VictoryGroup offset={chartConfig.bar.offset}>
                {/* Current Month Bar (Teal) */}
                <VictoryBar
                  data={currentMonthVictoryData}
                  barWidth={chartConfig.bar.width}
                  cornerRadius={chartConfig.bar.cornerRadius}
                  style={{
                    data: {
                      fill: Colors.primaryColor,
                    },
                  }}
                  labels={({datum}: any) => datum.changeText || ''}
                  labelComponent={
                    <VictoryLabel
                      dy={chartConfig.label.dy}
                      style={{
                        fill: ({datum}: any) =>
                          datum.changeColor || Colors.primaryColor,
                        ...Fonts.font500,
                        ...Fonts.sz10,
                      }}
                    />
                  }
                  events={[createBarPressHandler()]}
                  animate={chartConfig.animation}
                />

                {/* Previous Month Bar */}
                <VictoryBar
                  data={previousMonthVictoryData}
                  barWidth={chartConfig.bar.width}
                  cornerRadius={chartConfig.bar.cornerRadius}
                  style={{
                    data: {
                      fill: Colors.backgroundColor2,
                    },
                  }}
                  labels={({datum}: any) => datum.changeText || ''}
                  labelComponent={
                    <VictoryLabel
                      dy={chartConfig.label.dy}
                      style={{
                        fill: ({datum}: any) =>
                          datum.changeColor || Colors.backgroundColor2,
                        ...Fonts.font500,
                        ...Fonts.sz10,
                      }}
                    />
                  }
                  events={[createBarPressHandler()]}
                  animate={chartConfig.animation}
                />
              </VictoryGroup>
            </VictoryChart>
          </ScrollView>
        </View>
      ) : (
        <View style={comparisonStyles.noDataContainer}>
          <Text style={styles.nodata}>No comparison data available</Text>
        </View>
      )}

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
    marginTop: verticalScale(10),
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
  noDataContainer: {
    height: verticalScale(150),
    justifyContent: 'center',
    alignItems: 'center',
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
