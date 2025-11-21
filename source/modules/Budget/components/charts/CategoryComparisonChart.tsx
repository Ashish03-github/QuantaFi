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
    const dataToUse =
      !previousMonthData || previousMonthData.length === 0
        ? [
            {
              category: 'Groceries',
              totalSpent: 350,
              budgeted: 500,
            },
            {
              category: 'Housing',
              totalSpent: 550,
              budgeted: 450,
            },
            {
              category: 'Transportation',
              totalSpent: 420,
              budgeted: 500,
            },
            {
              category: 'Rent',
              totalSpent: 680,
              budgeted: 600,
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
    const dataToUse =
      !currentMonthData || currentMonthData.length === 0
        ? [
            {
              category: 'Groceries',
              totalSpent: 500,
              budgeted: 400,
            },
            {
              category: 'Housing',
              totalSpent: 450,
              budgeted: 460,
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

      // Fix for VictoryBar NaN issue: ensure y is always > y0
      const yValue = currentSpent === 0 ? 0.01 : currentSpent;

      return {
        x: label || item.category,
        y: yValue,
        percentageChange,
        changeText,
        changeColor,
        originalItem: item,
      };
    });
  }, [currentMonthData, previousMonthMap, Colors]);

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

      // Fix for VictoryBar NaN issue: ensure y is always > y0
      // When y === y0 (both 0), VictoryBar causes NaN errors in release mode
      const yValue = previousSpent === 0 ? 0.01 : previousSpent;

      return {
        x: label || previousItem?.category || item.category,
        y: yValue,
        y0: 0, // Explicitly set y0 to avoid NaN when y === y0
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

  const mockedData = [
    {
      label: '',
      x: 10,
      y: 30,
      y0: 30,
    },
  ];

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

              <VictoryGroup offset={chartConfig.bar.offset}>
                {/* Current Month Bar (Teal) */}
                <VictoryBar
                  data={currentMonthVictoryData}
                  barWidth={chartConfig.bar.width}
                  cornerRadius={4}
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
                        ...Fonts.font400,
                        ...Fonts.sz8,
                      }}
                    />
                  }
                  animate={chartConfig.animation}
                />

                {/* Previous Month Bar */}
                <VictoryBar
                  data={previousMonthVictoryData}
                  barWidth={chartConfig.bar.width}
                  cornerRadius={4}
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
