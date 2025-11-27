import React, {Fragment, useCallback, useMemo} from 'react';
import {View, Text, StyleSheet} from 'react-native';
import SwitchToggle from 'react-native-switch-toggle';
import {BudgetChartSkeleton, useBudgetStyles} from '../index';
import BudgetChartFilters from './BudgetChartFilters';
import {useTheme} from '../../../../hooks';
import {scale, verticalScale, fontScale} from '../../../../theme/scale';
import useGetCategoryWiseBudget from '../../hooks/useGetCategoryWiseBudget';
import {CategoryExpenditure} from '../../../Dashboard/types';
import {
  CategoryTransaction,
  CategoryTransactionsDetails,
} from '../CategoryTransactionsSheet';
import CategoryBudgetChart from './CategoryBudgetChart';
import CategoryComparisonChart from './CategoryComparisonChart';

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
  const [showLastMonth, setShowLastMonth] = React.useState(false);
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

  // Calculate previous month dates for comparison
  const previousMonthDates = useMemo(() => {
    if (!filterDates.startDate || !filterDates.endDate) {
      return {startDate: '', endDate: ''};
    }

    const start = new Date(filterDates.startDate);
    const end = new Date(filterDates.endDate);

    // Calculate previous month
    const prevStart = new Date(start);
    prevStart.setMonth(prevStart.getMonth() - 1);

    const prevEnd = new Date(end);
    prevEnd.setMonth(prevEnd.getMonth() - 1);

    // Ensure we stay within valid dates
    const daysInPrevMonth = new Date(
      prevStart.getFullYear(),
      prevStart.getMonth() + 1,
      0,
    ).getDate();
    prevEnd.setDate(Math.min(prevEnd.getDate(), daysInPrevMonth));

    return {
      startDate: prevStart.toISOString().split('T')[0],
      endDate: prevEnd.toISOString().split('T')[0],
    };
  }, [filterDates.startDate, filterDates.endDate]);

  const {categoryData, getCategoryDataLoading} = useGetCategoryWiseBudget({
    startDate: filterDates.startDate,
    endDate: filterDates.endDate,
    currentChartData,
  });

  // Fetch previous month data only when toggle is enabled and dates are valid
  const shouldFetchPreviousMonth =
    showLastMonth && previousMonthDates.startDate && previousMonthDates.endDate;

  const {
    categoryData: previousMonthData,
    getCategoryDataLoading: getPreviousMonthLoading,
  } = useGetCategoryWiseBudget({
    startDate: shouldFetchPreviousMonth ? previousMonthDates.startDate : '',
    endDate: shouldFetchPreviousMonth ? previousMonthDates.endDate : '',
    currentChartData,
  });

  // Get data based on current period
  // Use API data when available, otherwise use empty array
  const displayData: CategoryWithTransactions[] = useMemo(() => {
    if (categoryData && categoryData.length > 0) {
      return categoryData as CategoryWithTransactions[];
    }
    return [];
  }, [categoryData]);

  const previousDisplayData: CategoryWithTransactions[] = useMemo(() => {
    if (previousMonthData && previousMonthData.length > 0) {
      return previousMonthData as CategoryWithTransactions[];
    }
    return [];
  }, [previousMonthData]);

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

  return (
    <Fragment>
      <View style={styles.chartContainer}>
        <Text style={styles.heading}>Your Monthly Budget</Text>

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

        {/* Toggle Button for Show Last Month */}
        <View style={categoryStyles.toggleContainer}>
          <Text style={categoryStyles.toggleLabel}>Show last month</Text>
          <SwitchToggle
            testID="show-last-month-toggle"
            switchOn={showLastMonth}
            onPress={() => setShowLastMonth(!showLastMonth)}
            circleColorOff="#002C38"
            circleColorOn="#002C38"
            backgroundColorOn={Colors.primaryColor || '#88E1FA'}
            backgroundColorOff={Colors.grey || '#6C6C6C'}
            containerStyle={{
              width: scale(50),
              height: verticalScale(28),
              borderRadius: 25,
              padding: showLastMonth ? scale(5) : 0,
            }}
            circleStyle={categoryStyles.toggleButtonCircle}
          />
        </View>

        {/* Show Chart Based on Toggle */}
        {getCategoryDataLoading ||
        (showLastMonth && getPreviousMonthLoading) ? (
          <BudgetChartSkeleton />
        ) : showLastMonth ? (
          <CategoryComparisonChart
            currentMonthData={displayData}
            previousMonthData={previousDisplayData}
            // onCategoryPress is not passed - bottom sheet should only work for CategoryBudgetChart
          />
        ) : (
          <CategoryBudgetChart
            displayData={displayData}
            onCategoryPress={onCategoryPress}
          />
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
    marginTop: verticalScale(15),
    marginBottom: verticalScale(10),
  },
  toggleLabel: {
    color: '#FFFFFF',
    fontSize: fontScale(14),
    fontWeight: '500',
  },
  toggleButtonCircle: {
    width: scale(20),
    height: scale(20),
    borderRadius: scale(10),
  },
  dropdownRow: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginVertical: scale(10),
  },
  dropdownContainer: {
    flex: 1,
  },
});

export default BudgetCategoriesChart;
