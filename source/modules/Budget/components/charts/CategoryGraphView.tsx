import React, {Fragment, useCallback, useMemo} from 'react';
import {View, Text, StyleSheet} from 'react-native';
import SwitchToggle from 'react-native-switch-toggle';
import {BudgetChartSkeleton, useBudgetStyles} from '../index';
import BudgetChartFilters from './BudgetChartFilters';
import {useTheme} from '../../../../hooks';
import {scale, verticalScale, fontScale} from '../../../../theme/scale';
import useGetBudgetChartData from '../../hooks/useGetBudgetChartData';
import useGetBudgetComparisonData from '../../hooks/useGetBudgetComparisonData';
import {CategoryExpenditure} from '../../../Dashboard/types';
import {
  CategoryTransaction,
  CategoryTransactionsDetails,
} from '../CategoryTransactionsSheet';
import CategoryBudgetChart from './CategoryBudgetChart';
import CategoryComparisonChart from './CategoryComparisonChart';

interface CategoryGraphViewProps {
  budgetId?: string;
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
  handleCustomFilter: () => void;
  onCategoryPress?: (details: CategoryTransactionsDetails) => void;
}

interface CategoryWithTransactions extends CategoryExpenditure {
  transactions?: CategoryTransaction[];
}

const CategoryGraphView: React.FC<CategoryGraphViewProps> = ({
  budgetId,
  filterDates,
  setfilterDates,
  handleCustomFilter,
  onCategoryPress,
}) => {
  const [showLastMonth, setShowLastMonth] = React.useState(false);
  const {Colors, Layout, Fonts} = useTheme();
  const {styles} = useBudgetStyles();

  // Use the new budget chart data hook when budgetId is available
  // This provides real API data for CategoryBudgetChart
  const {
    categoryData: budgetChartData,
    getChartDataLoading: getBudgetChartDataLoading,
  } = useGetBudgetChartData({budgetId});

  // Use the comparison data hook for CategoryComparisonChart
  const {
    currentMonthData: comparisonCurrentMonthData,
    previousMonthData: comparisonPreviousMonthData,
    getComparisonDataLoading: getComparisonDataLoading,
  } = useGetBudgetComparisonData({budgetId});

  // Display data for CategoryBudgetChart - uses real API data
  const displayData: CategoryWithTransactions[] = useMemo(() => {
    if (budgetId && budgetChartData && budgetChartData.length > 0) {
      return budgetChartData as CategoryWithTransactions[];
    }
    return [];
  }, [budgetId, budgetChartData]);

  // Display data for CategoryComparisonChart - uses real API data
  const comparisonDisplayData: CategoryWithTransactions[] = useMemo(() => {
    if (comparisonCurrentMonthData && comparisonCurrentMonthData.length > 0) {
      return comparisonCurrentMonthData as CategoryWithTransactions[];
    }
    return [];
  }, [comparisonCurrentMonthData]);

  const previousDisplayData: CategoryWithTransactions[] = useMemo(() => {
    if (comparisonPreviousMonthData && comparisonPreviousMonthData.length > 0) {
      return comparisonPreviousMonthData as CategoryWithTransactions[];
    }
    return [];
  }, [comparisonPreviousMonthData]);

  // Only render if budgetId exists
  if (!budgetId) {
    return null;
  }

  return (
    <Fragment>
      <View style={styles.chartContainer}>
        <Text style={styles.heading}>Your Monthly Budget</Text>

        {/* Dropdowns in row format */}
        {/* <BudgetChartFilters
          isLoading={getBudgetChartDataLoading}
          graphType="categories"
          currentChartData={currentChartData}
          onGraphTypeChange={() => {}}
          onTimePeriodChange={handleTimePeriodChange}
          graphTypeTestID="graph-type-dropdown-categories"
          timePeriodTestID="categories-chart-dropdown"
          useCategoryStyles={true}
        /> */}

        {/* {currentChartData === 'custom' ? (
          <View style={[{marginTop: 10}]}>
            <Text testID="start-date" style={styles.subHeading}>
              Start Date: {filterDates.startDate}
            </Text>
            <Text testID="end-date" style={styles.subHeading}>
              End Date: {filterDates.endDate}
            </Text>
          </View>
        ) : null} */}

        {/* Toggle Button for Show Last Month */}
        <View style={categoryStyles.toggleContainer}>
          <Text
            style={[
              categoryStyles.toggleLabel,
              {...Fonts.font500, ...Fonts.sz12},
            ]}>
            Show last month
          </Text>
          <SwitchToggle
            testID="show-last-month-toggle"
            switchOn={showLastMonth}
            onPress={() => setShowLastMonth(!showLastMonth)}
            circleColorOff="#002C38"
            circleColorOn="#002C38"
            backgroundColorOn={Colors.primaryColor || '#88E1FA'}
            backgroundColorOff={Colors.grey || '#6C6C6C'}
            containerStyle={{
              width: scale(40),
              height: verticalScale(20),
              borderRadius: 25,
              padding: showLastMonth ? scale(5) : 0,
            }}
            circleStyle={categoryStyles.toggleButtonCircle}
          />
        </View>

        {/* Show Chart Based on Toggle */}
        {showLastMonth ? (
          comparisonDisplayData.length > 0 ? (
            <CategoryComparisonChart
              currentMonthData={comparisonDisplayData}
              previousMonthData={previousDisplayData}
              onCategoryPress={onCategoryPress}
            />
          ) : getComparisonDataLoading ? (
            <BudgetChartSkeleton />
          ) : (
            <CategoryComparisonChart
              currentMonthData={[]}
              previousMonthData={[]}
              onCategoryPress={onCategoryPress}
            />
          )
        ) : displayData.length > 0 ? (
          <CategoryBudgetChart
            budgetId={budgetId}
            displayData={displayData}
            onCategoryPress={onCategoryPress}
          />
        ) : getBudgetChartDataLoading ? (
          <BudgetChartSkeleton />
        ) : (
          <CategoryBudgetChart
            budgetId={budgetId}
            displayData={[]}
            onCategoryPress={onCategoryPress}
          />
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
    marginTop: verticalScale(15),
    marginBottom: verticalScale(10),
  },
  toggleLabel: {
    color: '#FFFFFF',
    // fontSize: fontScale(14),
    // fontWeight: '500',
  },
  toggleButtonCircle: {
    width: scale(16),
    height: scale(16),
    borderRadius: scale(10),
  },
});

export default CategoryGraphView;
