import React, {useCallback, useMemo} from 'react';
import {View, Text, StyleSheet} from 'react-native';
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
      // Random amount between 10% and 30% of remaining, minimum $20
      // Ensure we leave enough for remaining transactions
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
      amount: Math.round(amount * 100) / 100, // Round to 2 decimals
      date: dates[i].toISOString(),
      tag,
    });
  }

  // Ensure the last transaction accounts for any rounding differences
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
  displayData: CategoryWithTransactions[];
  onCategoryPress?: (details: CategoryTransactionsDetails) => void;
}

const CategoryBudgetChart: React.FC<CategoryBudgetChartProps> = ({
  displayData,
  onCategoryPress,
}) => {
  const {Colors, Fonts} = useTheme();
  const {styles} = useBudgetStyles();

  // Calculate color based on spending percentage
  const getBarColor = React.useCallback(
    (actualSpent: number, budgeted: number): string => {
      if (!budgeted || budgeted === 0) return Colors.grey || '#6C6C6C';

      const percentage = (actualSpent / budgeted) * 100;

      // Green for < 80%
      if (percentage < 80) {
        return Colors.green || '#4ED28B';
      }
      // Yellow for 80-100%
      if (percentage >= 80 && percentage <= 100) {
        return '#FFD700'; // Yellow/Gold
      }
      // Orange/Red for > 100%
      return Colors.orange || '#FF7B01'; // Orange to match the image
    },
    [Colors],
  );

  // Prepare single bar chart data with color coding
  const handleCategoryPress = useCallback(
    (item: CategoryWithTransactions) => {
      // Use dummy transactions if real transactions are not available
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
    },
    [onCategoryPress],
  );

  // Transform data to Victory format with dummy data if empty
  const victoryData = useMemo(() => {
    const dataToUse =
      !displayData || displayData.length === 0
        ? [
            {
              category: 'Groceries',
              totalSpent: 750,
              budgeted: 1000,
            },
            {
              category: 'Utilities',
              totalSpent: 425,
              budgeted: 500,
            },
            {
              category: 'Shopping',
              totalSpent: 405,
              budgeted: 450,
            },
            {
              category: 'Entertainment',
              totalSpent: 180,
              budgeted: 150,
            },
          ]
        : displayData;

    return dataToUse.map((item: CategoryWithTransactions | any) => {
      const actualSpent = item.totalSpent || 0;
      const budgeted = item.budgeted || 0;

      // Get color based on percentage
      const color = getBarColor(actualSpent, budgeted);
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
      const yValue = actualSpent === 0 ? 0.01 : actualSpent;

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

  const maxValue = useMemo(() => {
    if (!victoryData || !Array.isArray(victoryData) || victoryData.length === 0)
      return 1000;
    const values = victoryData
      .map((item: any) => (item && item.y) || 0)
      .filter((v: number) => !isNaN(v) && isFinite(v));
    if (values.length === 0) return 1000;
    const maxVal = Math.max(...values);
    // Add 20% padding to max value for better visualization
    return maxVal > 0 ? Math.ceil(maxVal * 1.2) : 1000;
  }, [victoryData]);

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
      {/* Bar Chart */}
      {victoryData && victoryData.length > 0 ? (
        <View style={categoryStyles.chartWrapper}>
          <VictoryChart
            domainPadding={{x: scale(50), y: verticalScale(40)}}
            domain={{y: [1, maxValue]}}
            padding={{
              left: scale(40),
              right: scale(40),
              top: scale(20),
              bottom: scale(30),
            }}>
            <VictoryAxis
              dependentAxis
              tickFormat={t => `$${t}`}
              style={{
                axis: {stroke: Colors.grey || '#6C6C6C', strokeWidth: 1},
                ticks: {stroke: Colors.lightGrey || '#6C6C6C', strokeWidth: 1},
                tickLabels: {
                  fill: Colors.lightGrey,
                  ...Fonts.font400,
                  ...Fonts.sz8,
                },
              }}
            />

            <VictoryAxis
              tickFormat={t => t}
              style={{
                axis: {stroke: Colors.grey || '#6C6C6C', strokeWidth: 1},
                ticks: {stroke: Colors.lightGrey || '#6C6C6C', strokeWidth: 1},
                tickLabels: {
                  fill: Colors.lightGrey,
                  ...Fonts.font400,
                  ...Fonts.sz8,
                },
              }}
            />

            <VictoryGroup offset={scale(20)}>
              <VictoryBar
                data={victoryData}
                barWidth={50}
                cornerRadius={5}
                style={{
                  data: {
                    fill: ({datum}: any) => datum.color,
                  },
                }}
                labels={({datum}: any) =>
                  `$${datum.actualSpent?.toFixed(0) || 0}`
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

              {/* <VictoryBar
                //other props...
                data={victoryData}
                labelComponent={<VictoryTooltip renderInPortal={false} />}
                cornerRadius={5}
                style={{
                  data: {
                    fill: Colors.primaryColor,
                  },
                  labels: {
                    fontSize: 12,
                    fill: '#c43a31',
                  },
                }}
                events={[createBarPressHandler()]}
                animate={{
                  easing: 'backOut',
                  duration: 400,
                }}
              /> */}
            </VictoryGroup>
          </VictoryChart>
        </View>
      ) : (
        <View style={categoryStyles.noDataContainer}>
          <Text style={styles.nodata}>No category data available</Text>
        </View>
      )}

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
  chartWrapper: {
    // marginTop: verticalScale(20),
  },
  categoryLabelText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '500',
  },
  noDataContainer: {
    height: verticalScale(150),
    justifyContent: 'center',
    alignItems: 'center',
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
