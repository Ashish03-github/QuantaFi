import React, {Fragment, useCallback} from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {BarChart} from 'react-native-gifted-charts';
import SwitchToggle from 'react-native-switch-toggle';
import {Dropdown, DropdownSkeleton} from '../../../components/common';
import {BudgetChartSkeleton, useBudgetStyles} from './index';
import {useTheme} from '../../../hooks';
import {fontScale, scale, verticalScale} from '../../../theme/scale';
import {SCREEN_WIDTH} from '../../../theme/layout';
import useGetCategoryWiseBudget from '../hooks/useGetCategoryWiseBudget';
import {CategoryExpenditure} from '../../Dashboard/types';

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
}

const BudgetCategoriesChart: React.FC<BudgetCategoriesChartProps> = ({
  filterDates,
  setfilterDates,
  currentChartData: initialChartData,
  handleCustomFilter,
  onGraphTypeChange,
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
  const DUMMY_CATEGORY_DATA: CategoryExpenditure[] = React.useMemo(() => {
    // Data matching the image order: Groceries (green, tallest), Utilities (yellow), Shopping (yellow), Entertainment (orange, shortest)
    return [
      {
        category: 'Groceries',
        categoryId: 'groceries_001',
        budgeted: 1000,
        totalSpent: 750, // 75% - Green (<80%) - Tallest bar
        ids: ['exp1', 'exp2'],
      },
      {
        category: 'Utilities',
        categoryId: 'utilities_001',
        budgeted: 500,
        totalSpent: 450, // 90% - Yellow (80-100%) - Second tallest
        ids: ['exp3', 'exp4'],
      },
      {
        category: 'Shopping',
        categoryId: 'shopping_001',
        budgeted: 500,
        totalSpent: 425, // 85% - Yellow (80-100%) - Third tallest (shorter than Utilities)
        ids: ['exp5', 'exp6'],
      },
      {
        category: 'Entertainment',
        categoryId: 'entertainment_001',
        budgeted: 400,
        totalSpent: 450, // 112.5% - Orange (>100%) - Shortest
        ids: ['exp7', 'exp8'],
      },
    ];
  }, []);

  // Get data based on current period
  // For now, always use dummy data to show the graph properly
  // TODO: When API is ready, uncomment the categoryData check below
  const displayData = React.useMemo(() => {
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
  const prepareBarChartData = React.useMemo(() => {
    if (!displayData || displayData.length === 0) return [];

    // Keep original order to match image (Groceries, Utilities, Shopping, Entertainment)
    // Remove sorting to maintain the visual order from the image
    return displayData.map((item: CategoryExpenditure, index: number) => {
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
        topLabelComponent: () => (
          <Text style={categoryStyles.categoryLabelText}>
            ${(actualSpent || 0).toFixed(0)}
          </Text>
        ),
      };
    });
  }, [displayData, Colors, getBarColor]);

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

  const timePeriodOptions = [
    {label: 'Last 30 days', value: '30days'},
    {label: 'Last 6 months', value: '6months'},
    {label: 'Last 1 year', value: '1year'},
    {label: 'Custom Date', value: 'custom'},
  ];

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

  const graphTypeOptions = [
    {label: 'Budget vs Expenses', value: 'budgetVsExpenses'},
    {label: 'Categories', value: 'categories'},
  ];

  return (
    <Fragment>
      <View style={styles.chartContainer}>
        <Text style={styles.heading}>
          Expenses against the projected budget
        </Text>

        {/* Dropdowns in row format */}
        <View style={categoryStyles.dropdownRow}>
          {/* Graph type dropdown */}
          {getCategoryDataLoading ? (
            <DropdownSkeleton />
          ) : (
            <Dropdown
              testID="graph-type-dropdown-categories"
              data={graphTypeOptions}
              dropdownPosition="top"
              value="categories"
              placeholder="Select Graph Type"
              placeholderTextStyle={{fontSize: fontScale(10)}}
              onChange={item => onGraphTypeChange(item.value)}
              containerStyle={{
                width: Layout.screenWidth.width / 3,
                // marginRight: scale(60),
              }}
              dropDownStyle={{
                width: Layout.screenWidth.width / 3,
                // paddingHorizontal: 0,
              }}
              style={{
                paddingVertical: verticalScale(3),
                paddingHorizontal: scale(10),
              }}
              selectedTextStyle={{fontSize: fontScale(10)}}
            />
          )}

          {/* Time period dropdown */}
          {getCategoryDataLoading ? (
            <DropdownSkeleton />
          ) : (
            <Dropdown
              testID="categories-chart-dropdown"
              data={timePeriodOptions}
              dropdownPosition="top"
              value={currentChartData}
              placeholder="Select Period"
              onChange={item => handleTimePeriodChange(item.value)}
              containerStyle={{width: Layout.screenWidth.width / 3}}
              dropDownStyle={{width: Layout.screenWidth.width / 3}}
              style={{
                paddingVertical: verticalScale(3),
                paddingHorizontal: scale(10),
                marginLeft: scale(10),
              }}
              selectedTextStyle={{fontSize: fontScale(10)}}
            />
          )}
        </View>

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
              width={SCREEN_WIDTH - scale(80)}
              height={verticalScale(200)}
              barWidth={scale(45)}
              barBorderRadius={scale(4)}
              hideRules
              noOfSections={6}
              yAxisThickness={1}
              xAxisThickness={1}
              initialSpacing={scale(30)}
              endSpacing={scale(30)}
              xAxisColor={Colors.white}
              yAxisColor={Colors.white}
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
