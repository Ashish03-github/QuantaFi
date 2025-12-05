import React, {useCallback, useMemo, useRef, useEffect} from 'react';
import {View, Text, StyleSheet, ScrollView} from 'react-native';
import {useBudgetStyles} from '../index';
import {useTheme} from '../../../../hooks';
import {fontScale, scale, verticalScale} from '../../../../theme/scale';
import {SCREEN_WIDTH} from '../../../../theme/layout';
import {CategoryExpenditure} from '../../../Dashboard/types';
import {
  CategoryTransaction,
  CategoryTransactionsDetails,
} from '../CategoryTransactionsSheet';
import {
  VictoryBar,
  VictoryChart,
  VictoryGroup,
  VictoryTheme,
  VictoryAxis,
  VictoryLabel,
  VictoryTooltip,
} from 'victory-native';
import useGetCategoryTransactions from '../../hooks/useGetCategoryTransactions';

// Generate dummy transactions for a category
const generateDummyTransactions = (
  category: string,
  totalSpent: number,
): CategoryTransaction[] => {
  const merchantsByCategory: Record<string, string[]> = {
    Groceries: ['Whole Foods', 'Walmart', 'Target', 'Kroger', 'Safeway'],
    Utilities: [
      'Electric Company',
      'Water Department',
      'Gas Company',
      'Internet Provider',
    ],
    Shopping: ['Amazon', 'Best Buy', 'Nike', 'Zara', "Macy's"],
    Entertainment: [
      'Netflix',
      'Spotify',
      'Movie Theater',
      'Concert Hall',
      'Theme Park',
    ],
    Transportation: [
      'Uber',
      'Lyft',
      'Gas Station',
      'Parking',
      'Public Transit',
    ],
    Dining: [
      "McDonald's",
      'Starbucks',
      'Olive Garden',
      'Local Restaurant',
      'Food Delivery',
    ],
    Healthcare: [
      'Pharmacy',
      "Doctor's Office",
      'Hospital',
      'Dental Clinic',
      'Lab',
    ],
    Education: [
      'Bookstore',
      'Online Course',
      'University',
      'Tutoring',
      'Supplies',
    ],
  };

  const tagsByCategory: Record<string, string[]> = {
    Groceries: ['Food', 'Household', 'Essentials'],
    Utilities: ['Bill', 'Service', 'Monthly'],
    Shopping: ['Retail', 'Online', 'Clothing'],
    Entertainment: ['Subscription', 'Event', 'Leisure'],
    Transportation: ['Ride', 'Fuel', 'Parking'],
    Dining: ['Restaurant', 'Fast Food', 'Coffee'],
    Healthcare: ['Medical', 'Prescription', 'Appointment'],
    Education: ['Course', 'Books', 'Supplies'],
  };

  const merchants = merchantsByCategory[category] || [
    'Merchant 1',
    'Merchant 2',
    'Merchant 3',
  ];
  const tags = tagsByCategory[category] || ['General', 'Other', 'Misc'];

  // If totalSpent is 0 or very small, create a single small transaction
  if (totalSpent <= 0) {
    return [
      {
        id: `dummy-${category.toLowerCase()}-1`,
        merchant: merchants[0],
        amount: 0,
        date: new Date().toISOString(),
        tag: tags[0],
      },
    ];
  }

  // Generate 5-8 transactions
  const numTransactions = Math.floor(Math.random() * 4) + 5;
  const transactions: CategoryTransaction[] = [];
  let remainingAmount = totalSpent;

  // Generate dates for the last 30 days
  const today = new Date();
  const dates: Date[] = [];
  for (let i = 0; i < numTransactions; i++) {
    const daysAgo = Math.floor(Math.random() * 30);
    const date = new Date(today);
    date.setDate(date.getDate() - daysAgo);
    dates.push(date);
  }
  dates.sort((a, b) => b.getTime() - a.getTime()); // Sort descending (newest first)

  for (let i = 0; i < numTransactions; i++) {
    // Calculate amount (distribute remaining amount, last transaction gets the rest)
    let amount: number;
    if (i === numTransactions - 1) {
      // Last transaction gets all remaining amount
      amount = Math.max(remainingAmount, 10); // Ensure minimum $10
    } else {
      const minForOthers = (numTransactions - i - 1) * 20;
      const available = Math.max(remainingAmount - minForOthers, 0);
      if (available <= 0) {
        amount = 20; // Minimum amount
      } else {
        const maxPercent = Math.min(0.3, available / remainingAmount);
        const percent = 0.1 + Math.random() * (maxPercent - 0.1);
        amount = Math.max(Math.floor(remainingAmount * percent), 20);
      }
    }
    remainingAmount -= amount;

    const merchant = merchants[Math.floor(Math.random() * merchants.length)];
    const tag = tags[Math.floor(Math.random() * tags.length)];

    transactions.push({
      id: `dummy-${category.toLowerCase()}-${i + 1}`,
      merchant,
      amount: Math.round(amount * 100) / 100,
      date: dates[i].toISOString(),
      tag,
    });
  }

  if (transactions.length > 0 && Math.abs(remainingAmount) > 0.01) {
    transactions[transactions.length - 1].amount =
      Math.round(
        (transactions[transactions.length - 1].amount + remainingAmount) * 100,
      ) / 100;
  }

  return transactions;
};

interface CategoryWithTransactions extends CategoryExpenditure {
  transactions?: CategoryTransaction[];
}

interface CategoryBudgetChartProps {
  budgetId?: string;
  displayData: CategoryWithTransactions[];
  onCategoryPress?: (details: CategoryTransactionsDetails) => void;
  onCategoryLongPress?: (details: CategoryTransactionsDetails) => void;
}

const CategoryBudgetChart: React.FC<CategoryBudgetChartProps> = ({
  budgetId,
  displayData,
  onCategoryPress,
  onCategoryLongPress,
}) => {
  const {Colors, Fonts} = useTheme();
  const {styles} = useBudgetStyles();
  const {getCategoryTransactions, loading: transactionsLoading} =
    useGetCategoryTransactions();

  const pressedItemRef = useRef<CategoryWithTransactions | null>(null);
  const pressStartTimeRef = useRef<number>(0);
  const longPressTriggeredRef = useRef<boolean>(false);

  const getBarColor = React.useCallback(
    (actualSpent: number, budgeted: number): string => {
      if (!budgeted || budgeted === 0) return Colors.grey || '#6C6C6C';
      const percentage = (actualSpent / budgeted) * 100;
      if (percentage < 80) {
        return Colors.green || '#4ED28B';
      }
      if (percentage >= 80 && percentage <= 100) {
        return '#FFD700';
      }
      return Colors.orange || '#FF7B01';
    },
    [Colors],
  );

  const handleCategoryPress = useCallback(
    async (item: CategoryWithTransactions) => {
      if (longPressTriggeredRef.current) {
        longPressTriggeredRef.current = false;
        return;
      }

      if (!budgetId || !item.categoryId) {
        const transactions =
          item.transactions && item.transactions.length > 0
            ? item.transactions
            : generateDummyTransactions(item.category, item.totalSpent || 0);

        onCategoryPress?.({
          category: item.category,
          budgeted: item.budgeted || 0,
          totalSpent: item.totalSpent || 0,
          transactions,
        });
        return;
      }

      const result = await getCategoryTransactions(budgetId, item.categoryId);

      if (result && result.transactions.length > 0) {
        onCategoryPress?.({
          category: result.categoryName || item.category,
          budgeted: result.budgetedAmount || item.budgeted || 0,
          totalSpent: result.actualSpent || item.totalSpent || 0,
          transactions: result.transactions,
        });
      } else {
        const transactions =
          item.transactions && item.transactions.length > 0
            ? item.transactions
            : generateDummyTransactions(item.category, item.totalSpent || 0);

        onCategoryPress?.({
          category: item.category,
          budgeted: item.budgeted || 0,
          totalSpent: item.totalSpent || 0,
          transactions,
        });
      }
    },
    [budgetId, onCategoryPress, getCategoryTransactions],
  );

  const handleCategoryLongPress = useCallback(
    async (item: CategoryWithTransactions) => {
      if (!onCategoryLongPress) {
        return;
      }
      longPressTriggeredRef.current = true;
      onCategoryLongPress({
        category: item.category || 'Unknown',
        budgeted: item.budgeted || 0,
        totalSpent: item.totalSpent || 0,
        transactions: item.transactions || [],
      });
    },
    [onCategoryLongPress],
  );

  // Dummy categories for x-axis when no data
  const dummyCategories = useMemo(
    () => [
      'Groceries',
      'Entertainment',
      'Transportation',
      'Dining',
      'Shopping',
    ],
    [],
  );

  const victoryData = useMemo(() => {
    if (!displayData || displayData.length === 0) {
      // Return empty array when no data - this will show only axes without labels
      return [];
    }
    return displayData.map((item: CategoryWithTransactions | any) => {
      const actualSpent = item.totalSpent || 0;
      const budgeted = item.budgeted || 0;
      const color = getBarColor(actualSpent, budgeted);
      let label = item.category;

      if (label && label.length > 10) {
        const midPoint = Math.ceil(label.length / 2);
        const spaceIndex = label.lastIndexOf(' ', midPoint);
        if (spaceIndex > 0) {
          label = label.substring(0, spaceIndex) + '...';
        } else {
          label = label.substring(0, midPoint) + '...';
        }
      }

      const yValue = budgeted === 0 ? 0.01 : budgeted;

      return {
        x: label || item.category,
        y: yValue,
        color: color || Colors.grey || '#6C6C6C',
        actualSpent,
        budgeted,
        originalItem: item,
      };
    });
  }, [displayData, Colors, getBarColor]);

  console.log('Victory Data:', victoryData);

  const maxValue = useMemo(() => {
    if (!victoryData || !Array.isArray(victoryData) || victoryData.length === 0)
      return 1000;
    const values = victoryData
      .map((item: any) => (item && item.y) || 0)
      .filter((v: number) => !isNaN(v) && isFinite(v));
    if (values.length === 0) return 1000;
    const maxVal = Math.max(...values);
    // Round up to nearest 100 for clean y-axis increments
    if (maxVal > 0) {
      const rounded = Math.ceil((maxVal * 1.2) / 100) * 100;
      return rounded > 0 ? rounded : 1000;
    }
    return 1000;
  }, [victoryData]);

  const BARS_TO_SHOW = 5;
  const BAR_WIDTH = scale(45);
  const BAR_SPACING = scale(25);
  const CHART_PADDING_LEFT = scale(30);
  const CHART_PADDING_RIGHT = scale(16);
  const MIN_CHART_WIDTH = SCREEN_WIDTH - scale(20);

  // Dynamic padding based on number of items
  const domainPaddingX = useMemo((): [number, number] => {
    const itemCount = victoryData?.length || 0;
    return [scale(50), BAR_SPACING];
  }, [victoryData]);

  const visibleWidth = useMemo(() => {
    return (
      CHART_PADDING_LEFT +
      BARS_TO_SHOW * BAR_WIDTH +
      (BARS_TO_SHOW - 1) * BAR_SPACING +
      CHART_PADDING_RIGHT
    );
  }, []);

  const chartWidth = useMemo(() => {
    if (!victoryData || victoryData.length === 0) return visibleWidth;
    const itemCount = victoryData.length;
    if (itemCount <= 3) {
      const calculatedWidth =
        CHART_PADDING_LEFT +
        itemCount * BAR_WIDTH +
        (itemCount - 1) * BAR_SPACING +
        CHART_PADDING_RIGHT;
      return Math.max(calculatedWidth, visibleWidth);
    }
    // For more items, use original calculation
    const calculatedWidth =
      CHART_PADDING_LEFT +
      itemCount * BAR_WIDTH +
      (itemCount - 1) * BAR_SPACING +
      CHART_PADDING_RIGHT;
    return Math.max(calculatedWidth, visibleWidth);
  }, [victoryData, visibleWidth]);

  // Timer ref for long press detection
  const longPressTimerRef = useRef<NodeJS.Timeout | null>(null);

  const createBarPressHandler = useCallback(
    () => ({
      target: 'data' as const,
      eventHandlers: {
        onPressIn: () => {
          return [
            {
              target: 'data' as const,
              mutation: (props: any) => {
                const item = props.datum?.originalItem;
                if (item) {
                  pressedItemRef.current = item;
                  pressStartTimeRef.current = Date.now();
                  longPressTriggeredRef.current = false;

                  if (onCategoryLongPress) {
                    longPressTimerRef.current = setTimeout(() => {
                      if (
                        pressedItemRef.current &&
                        !longPressTriggeredRef.current
                      ) {
                        longPressTriggeredRef.current = true;
                        handleCategoryLongPress(pressedItemRef.current);
                      }
                    }, 500);
                  }
                }
              },
            },
          ];
        },
        onPressOut: () => {
          return [
            {
              target: 'data' as const,
              mutation: () => {
                // Clear long press timer
                if (longPressTimerRef.current) {
                  clearTimeout(longPressTimerRef.current);
                  longPressTimerRef.current = null;
                }
              },
            },
          ];
        },
        onPress: () => {
          return [
            {
              target: 'data' as const,
              mutation: () => {
                // Clear long press timer
                if (longPressTimerRef.current) {
                  clearTimeout(longPressTimerRef.current);
                  longPressTimerRef.current = null;
                }

                // Only trigger normal press if long press wasn't triggered
                if (!longPressTriggeredRef.current && pressedItemRef.current) {
                  handleCategoryPress(pressedItemRef.current);
                }

                // Reset refs
                longPressTriggeredRef.current = false;
                pressedItemRef.current = null;
              },
            },
          ];
        },
      },
    }),
    [handleCategoryPress, handleCategoryLongPress, onCategoryLongPress],
  );

  // Cleanup timer on unmount
  useEffect(() => {
    return () => {
      if (longPressTimerRef.current) {
        clearTimeout(longPressTimerRef.current);
      }
    };
  }, []);

  const hasRealData = displayData && displayData.length > 0;
  const CHART_HEIGHT = verticalScale(280);
  // console.log('Rendering CategoryBudgetChart with data:', displayData);

  return (
    <View>
      {/* Bar Chart - Always show chart with axes */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={categoryStyles.scrollContent}
        style={[categoryStyles.scrollView]}>
        <View style={[categoryStyles.chartWrapper]}>
          <VictoryChart
            width={chartWidth}
            height={CHART_HEIGHT}
            domainPadding={{
              x: domainPaddingX,
              y: verticalScale(40),
            }}
            domain={{y: [0, maxValue]}}
            padding={{
              left: CHART_PADDING_LEFT,
              // right: CHART_PADDING_RIGHT,
              top: scale(20),
              bottom: scale(30),
            }}>
            <VictoryAxis
              dependentAxis
              tickFormat={t => `$${t}`}
              style={{
                axis: {stroke: Colors.grey || '#6C6C6C', strokeWidth: 1},
                ticks: {
                  stroke: Colors.lightGrey || '#6C6C6C',
                  strokeWidth: 1,
                },
                tickLabels: {
                  fill: Colors.lightGrey,
                  ...Fonts.font400,
                  ...Fonts.sz8,
                },
              }}
            />

            <VictoryAxis
              tickFormat={t => t}
              tickValues={hasRealData ? undefined : dummyCategories}
              style={{
                axis: {stroke: Colors.grey || '#6C6C6C', strokeWidth: 1},
                ticks: {
                  stroke: Colors.lightGrey || '#6C6C6C',
                  strokeWidth: 1,
                },
                tickLabels: {
                  fill: Colors.lightGrey,
                  ...Fonts.font400,
                  ...Fonts.sz8,
                },
              }}
            />

            {hasRealData && (
              <VictoryGroup offset={0}>
                <VictoryBar
                  data={victoryData}
                  barWidth={BAR_WIDTH}
                  cornerRadius={5}
                  style={{
                    data: {
                      fill: ({datum}: any) => datum.color,
                      opacity: 1,
                    },
                  }}
                  labels={({datum}: any) =>
                    `$${datum.budgeted?.toFixed(0) || 0}`
                  }
                  labelComponent={
                    <VictoryLabel
                      dy={-5}
                      style={{
                        fill: Colors.lightGrey,
                        ...Fonts.font400,
                        ...Fonts.sz8,
                      }}
                    />
                  }
                  events={[createBarPressHandler()]}
                  animate={{
                    duration: 400,
                    onLoad: {duration: 400},
                    easing: 'bounceOut',
                  }}
                />
              </VictoryGroup>
            )}
          </VictoryChart>
        </View>
      </ScrollView>

      <Text
        style={[categoryStyles.statusLabel, {...Fonts.font500, ...Fonts.sz12}]}>
        Status
      </Text>
      <View style={categoryStyles.statusLegendRow}>
        <View style={styles.legend}>
          <View
            style={[
              styles.legendBox,
              {backgroundColor: Colors.green || '#4ED28B'},
            ]}
          />
          <Text style={styles.legendText}>&lt; 80%</Text>
        </View>
        <View style={styles.legend}>
          <View style={[styles.legendBox, {backgroundColor: '#FFD700'}]} />
          <Text style={styles.legendText}>80 - 100%</Text>
        </View>
        <View style={styles.legend}>
          <View
            style={[
              styles.legendBox,
              {backgroundColor: Colors.orange || '#FF7B01'},
            ]}
          />
          <Text style={styles.legendText}>&gt; 100%</Text>
        </View>
      </View>
    </View>
  );
};

const categoryStyles = StyleSheet.create({
  scrollView: {
    flexGrow: 0,
  },
  scrollContent: {
    // paddingVertical: verticalScale(10),
  },
  chartWrapper: {
    // marginTop: verticalScale(20),
  },
  categoryLabelText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '500',
  },
  statusLegendRow: {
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

export default CategoryBudgetChart;
