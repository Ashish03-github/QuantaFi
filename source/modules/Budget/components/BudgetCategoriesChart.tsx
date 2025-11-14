import React, {Fragment, useCallback} from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {BarChart} from 'react-native-gifted-charts';
import {BudgetChartSkeleton, useBudgetStyles} from './index';
import BudgetChartFilters from './BudgetChartFilters';
import {useTheme} from '../../../hooks';
import {scale, verticalScale} from '../../../theme/scale';
import {SCREEN_WIDTH} from '../../../theme/layout';
import useGetCategoryWiseBudget from '../hooks/useGetCategoryWiseBudget';
import {CategoryExpenditure} from '../../Dashboard/types';
import {
  CategoryTransaction,
  CategoryTransactionsDetails,
} from './CategoryTransactionsSheet';

interface BudgetCategoriesChartProps {
  filterDates: {
    startDate: string;
    endDate: string;
  };
  setfilterDates: React.Dispatch<
    React.SetStateAction<{
      startDate: string;
      endDate: string;
    }>
  >;
  currentChartData: string;
  handleCustomFilter: () => void;
  onGraphTypeChange: (type: string) => void;
  onCategoryPress?: (details: CategoryTransactionsDetails) => void;
}

interface CategoryWithTransactions extends CategoryExpenditure {
  transactions?: CategoryTransaction[];
}

const BudgetCategoriesChart: React.FC<BudgetCategoriesChartProps> = ({
  filterDates,
  setfilterDates,
  currentChartData: initialChartData,
  handleCustomFilter,
  onGraphTypeChange,
  onCategoryPress,
}) => {
  const [showLastMonth, setShowLastMonth] = React.useState(true);
  const [currentChartData, setCurrentChartData] = React.useState(
    initialChartData || '6months',
  );
  const {Colors, Layout} = useTheme();
  const {styles} = useBudgetStyles();

  // Sync with prop changes
  React.useEffect(() => {
    if (initialChartData) {
      setCurrentChartData(initialChartData);
    }
  }, [initialChartData]);

  const {categoryData, getCategoryDataLoading} = useGetCategoryWiseBudget({
    startDate: filterDates.startDate,
    endDate: filterDates.endDate,
    currentChartData,
  });

  // Dummy data structure matching the image - always show for now
  // This structure should match what backend API will return
  const DUMMY_CATEGORY_DATA: CategoryWithTransactions[] = React.useMemo(() => {
    return [
      {
        category: 'Groceries',
        categoryId: 'groceries_001',
        budgeted: 900,
        totalSpent: 750,
        ids: ['exp1', 'exp2'],
        transactions: [
          {
            id: 'gro-1',
            merchant: 'Walmart',
            amount: 120,
            date: '2025-02-08',
            tag: 'Groceries',
          },
          {
            id: 'gro-2',
            merchant: "Trader Joe's",
            amount: 75,
            date: '2025-02-04',
            tag: 'Groceries',
          },
          {
            id: 'gro-3',
            merchant: 'Kostas Supermarket',
            amount: 55,
            date: '2025-02-02',
            tag: 'Groceries',
          },
          {
            id: 'gro-4',
            merchant: 'Ranch 24 Market',
            amount: 65,
            date: '2025-02-01',
            tag: 'Groceries',
          },
          {
            id: 'gro-5',
            merchant: 'Wholemart',
            amount: 100,
            date: '2025-01-28',
            tag: 'Groceries',
          },
        ],
      },
      {
        category: 'Utilities',
        categoryId: 'utilities_001',
        budgeted: 500,
        totalSpent: 450,
        ids: ['exp3', 'exp4'],
        transactions: [
          {
            id: 'uti-1',
            merchant: 'City Power',
            amount: 180,
            date: '2025-01-30',
            tag: 'Utilities',
          },
          {
            id: 'uti-2',
            merchant: 'PureWater Co.',
            amount: 90,
            date: '2025-01-20',
            tag: 'Utilities',
          },
          {
            id: 'uti-3',
            merchant: 'FiberNet',
            amount: 180,
            date: '2025-01-18',
            tag: 'Internet',
          },
        ],
      },
      {
        category: 'Shopping',
        categoryId: 'shopping_001',
        budgeted: 500,
        totalSpent: 425,
        ids: ['exp5', 'exp6'],
        transactions: [
          {
            id: 'sho-1',
            merchant: 'Amazon',
            amount: 240,
            date: '2025-02-05',
            tag: 'Online',
          },
          {
            id: 'sho-2',
            merchant: 'Target',
            amount: 110,
            date: '2025-01-26',
            tag: 'Household',
          },
          {
            id: 'sho-3',
            merchant: 'Nike',
            amount: 75,
            date: '2025-01-19',
            tag: 'Apparel',
          },
        ],
      },
      {
        category: 'Entertainment',
        categoryId: 'entertainment_001',
        budgeted: 400,
        totalSpent: 450,
        ids: ['exp7', 'exp8'],
        transactions: [
          {
            id: 'ent-1',
            merchant: 'Cinema XXI',
            amount: 65,
            date: '2025-01-31',
            tag: 'Movies',
          },
          {
            id: 'ent-2',
            merchant: 'Spotify',
            amount: 15,
            date: '2025-01-29',
            tag: 'Subscription',
          },
          {
            id: 'ent-3',
            merchant: 'Play Station Store',
            amount: 120,
            date: '2025-01-25',
            tag: 'Gaming',
          },
          {
            id: 'ent-4',
            merchant: 'Concertix',
            amount: 250,
            date: '2025-01-12',
            tag: 'Live Events',
          },
        ],
      },
    ];
  }, []);

  // Get data based on current period
  // For now, always use dummy data to show the graph properly
  // TODO: When API is ready, uncomment the categoryData check below
  const displayData: CategoryWithTransactions[] = React.useMemo(() => {
    // Always show dummy data for now - uncomment below when API is ready
    // if (categoryData && categoryData.length > 0) {
    //   return categoryData;
    // }
    return DUMMY_CATEGORY_DATA;
  }, [currentChartData]);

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
      onCategoryPress?.({
        category: item.category,
        budgeted: item.budgeted || 0,
        totalSpent: item.totalSpent || 0,
        transactions: item.transactions || [],
      });
    },
    [onCategoryPress],
  );

  const prepareBarChartData = React.useMemo(() => {
    if (!displayData || displayData.length === 0) return [];

    // Keep original order to match image (Groceries, Utilities, Shopping, Entertainment)
    // Remove sorting to maintain the visual order from the image
    return displayData.map((item: CategoryWithTransactions) => {
      const actualSpent = item.totalSpent || 0;
      const budgeted = item.budgeted || 0;

      // Get color based on percentage
      const color = getBarColor(actualSpent, budgeted);

      // Handle long category names - split into two lines if needed (like "Entertai-ment")
      let label = item.category;
      if (label.length > 10) {
        // Split long labels into two lines
        const midPoint = Math.ceil(label.length / 2);
        const spaceIndex = label.lastIndexOf(' ', midPoint);
        if (spaceIndex > 0) {
          label =
            label.substring(0, spaceIndex) +
            '\n' +
            label.substring(spaceIndex + 1);
        } else {
          // Split at midpoint if no space found
          label =
            label.substring(0, midPoint) + '-\n' + label.substring(midPoint);
        }
      }

      return {
        value: actualSpent || 0, // Bar height shows actual spent amount - ensure it's always a number
        label: label || '', // Category label - will appear below bar
        frontColor: color || Colors.grey || '#6C6C6C', // Color based on percentage - ensure always defined
        // Don't set spacing in data object - let chart spacing prop handle it
        labelTextStyle: {
          color: Colors.white || '#FFFFFF',
          fontSize: 10,
          textAlign: 'center',
          width: '100%',
        },
        onPress: () => handleCategoryPress(item),
        topLabelComponent: () => (
          <Text style={categoryStyles.categoryLabelText}>
            ${(actualSpent || 0).toFixed(0)}
          </Text>
        ),
      };
    });
  }, [displayData, Colors, getBarColor, handleCategoryPress]);

  const barData = prepareBarChartData;

  // Handle time period change
  const handleTimePeriodChange = useCallback(
    (value: string) => {
      setCurrentChartData(value);
      const today = new Date(Date.now());
      let fromDate = new Date();
      let toDate = new Date();

      switch (value) {
        case '6months':
          let targetMonth = today.getMonth() - 5;
          let targetYear = today.getFullYear();

          if (targetMonth < 0) {
            targetMonth += 12;
            targetYear -= 1;
          }

          fromDate.setFullYear(targetYear);
          fromDate.setMonth(targetMonth);
          fromDate.setDate(1);
          fromDate.setHours(0, 0, 0, 0);

          toDate.setFullYear(today.getFullYear());
          toDate.setMonth(today.getMonth() + 1);
          toDate.setDate(0);
          toDate.setHours(23, 59, 59, 999);

          setfilterDates({
            startDate: fromDate.toISOString().split('T')[0],
            endDate: toDate.toISOString().split('T')[0],
          });
          break;
        case '1year':
          fromDate.setFullYear(today.getFullYear() - 1);
          fromDate.setMonth(today.getMonth());
          fromDate.setDate(1);
          fromDate.setHours(0, 0, 0, 0);

          toDate.setFullYear(today.getFullYear());
          toDate.setMonth(today.getMonth() + 1);
          toDate.setDate(0);
          toDate.setHours(23, 59, 59, 999);

          setfilterDates({
            startDate: fromDate.toISOString().split('T')[0],
            endDate: toDate.toISOString().split('T')[0],
          });
          break;
        case '30days':
          fromDate.setTime(today.getTime() - 30 * 24 * 60 * 60 * 1000);
          fromDate.setHours(0, 0, 0, 0);
          toDate.setDate(today.getDate());
          toDate.setHours(23, 59, 59, 999);

          setfilterDates({
            startDate: fromDate.toISOString().split('T')[0],
            endDate: toDate.toISOString().split('T')[0],
          });
          break;
        case 'custom':
          handleCustomFilter();
          break;
      }
    },
    [setfilterDates, handleCustomFilter],
  );

  const maxValue = React.useMemo(() => {
    const data = prepareBarChartData;
    if (!data || !Array.isArray(data) || data.length === 0) return 1000;
    const values = data
      .map((item: any) => (item && item.value) || 0)
      .filter((v: number) => !isNaN(v) && isFinite(v));
    if (values.length === 0) return 1000;
    const maxVal = Math.max(...values);
    // Add 20% padding to max value for better visualization
    return maxVal > 0 ? Math.ceil(maxVal * 1.2) : 1000;
  }, [prepareBarChartData]);

  return (
    <Fragment>
      <View style={styles.chartContainer}>
        <Text style={styles.heading}>
          Expenses against the projected budget
        </Text>

        {/* Dropdowns in row format */}
        <BudgetChartFilters
          isLoading={getCategoryDataLoading}
          graphType="categories"
          currentChartData={currentChartData}
          onGraphTypeChange={onGraphTypeChange}
          onTimePeriodChange={handleTimePeriodChange}
          graphTypeTestID="graph-type-dropdown-categories"
          timePeriodTestID="categories-chart-dropdown"
          useCategoryStyles={true}
        />

        {currentChartData === 'custom' ? (
          <View style={[{marginTop: 10}]}>
            <Text testID="start-date" style={styles.subHeading}>
              Start Date: {filterDates.startDate}
            </Text>
            <Text testID="end-date" style={styles.subHeading}>
              End Date: {filterDates.endDate}
            </Text>
          </View>
        ) : null}

        {/* Status Legend - Below the graph */}
        <View style={categoryStyles.statusLegendRow}>
          {/* <Text style={categoryStyles.statusHeading}>Status</Text> */}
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

        {/* Bar Chart */}
        {barData && Array.isArray(barData) && barData.length > 0 ? (
          <View style={categoryStyles.chartWrapper}>
            <BarChart
              data={barData}
              width={SCREEN_WIDTH - scale(100)}
              height={verticalScale(200)}
              barWidth={scale(45)}
              barBorderRadius={scale(4)}
              hideRules
              noOfSections={6}
              yAxisThickness={1}
              xAxisThickness={1}
              initialSpacing={scale(30)}
              endSpacing={scale(30)}
              xAxisColor={Colors.grey}
              yAxisColor={Colors.grey}
              yAxisTextStyle={styles.graphLabelMarkerTextStyle}
              showVerticalLines={false}
              maxValue={maxValue || 1000}
              yAxisLabelSuffix="$"
              isAnimated
              animationDuration={300}
            />
          </View>
        ) : (
          <View style={categoryStyles.noDataContainer}>
            <Text style={styles.nodata}>No category data available</Text>
          </View>
        )}
      </View>

      {/* <CategoryTransactionsSheet
        visible={showTransactionsSheet}
        categoryName={selectedCategoryDetails?.category}
        budgeted={selectedCategoryDetails?.budgeted}
        totalSpent={selectedCategoryDetails?.totalSpent}
        transactions={selectedCategoryDetails?.transactions || []}
        onClose={closeTransactionsSheet}
        onEditTransaction={handleEditTransaction}
      /> */}
    </Fragment>
  );
};

const categoryStyles = StyleSheet.create({
  toggleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: verticalScale(10),
    marginBottom: verticalScale(10),
  },
  dropdownRow: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    // alignItems: 'flex-end',
    marginVertical: scale(10),
    // backgroundColor: 'red',
  },
  dropdownContainer: {
    flex: 1,
    // marginRight: scale(40),
  },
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
  statusLegendContainer: {
    marginTop: verticalScale(10),
    // paddingTop: verticalScale(15),
  },
  statusHeading: {
    color: '#FFFFFF',
    fontSize: scale(12),
    fontWeight: '500',
    marginBottom: verticalScale(10),
  },
  statusLegendRow: {
    marginTop: scale(5),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    flexWrap: 'wrap',
  },
});

export default BudgetCategoriesChart;
