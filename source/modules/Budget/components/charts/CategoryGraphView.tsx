import React, {Fragment, useMemo} from 'react';
import {View, Text, StyleSheet} from 'react-native';
import SwitchToggle from 'react-native-switch-toggle';
import {BudgetChartSkeleton, useBudgetStyles} from '../index';
import BudgetChartFilters from './BudgetChartFilters';
import {useTheme} from '../../../../hooks';
import {scale, verticalScale, fontScale} from '../../../../theme/scale';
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
  onCategoryLongPress?: (details: CategoryTransactionsDetails) => void;
  budgetChartData?: CategoryExpenditure[];
  comparisonCurrentMonthData?: CategoryExpenditure[];
  comparisonPreviousMonthData?: CategoryExpenditure[];
  getBudgetChartDataLoading?: boolean;
  getComparisonDataLoading?: boolean;
  getComparisonData?: (budgetIdParam?: string) => Promise<void>;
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
  onCategoryLongPress,
  budgetChartData = [],
  comparisonCurrentMonthData = [],
  comparisonPreviousMonthData = [],
  getBudgetChartDataLoading = false,
  getComparisonDataLoading = false,
  getComparisonData,
}) => {
  const [showLastMonth, setShowLastMonth] = React.useState(false);
  const [isTransitioning, setIsTransitioning] = React.useState(false);
  const prevBudgetIdRef = React.useRef<string | undefined>(budgetId);
  const hasAttemptedComparisonFetchRef = React.useRef<boolean>(false);
  const {Colors, Layout, Fonts} = useTheme();
  const {styles} = useBudgetStyles();

  React.useEffect(() => {
    if (
      prevBudgetIdRef.current !== undefined &&
      prevBudgetIdRef.current !== budgetId
    ) {
      setIsTransitioning(true);
    }
    prevBudgetIdRef.current = budgetId;
  }, [budgetId]);

  React.useEffect(() => {
    setShowLastMonth(false);
    hasAttemptedComparisonFetchRef.current = false;
  }, [budgetId]);

  React.useEffect(() => {
    if (showLastMonth && budgetId && getComparisonData) {
      const hasData =
        comparisonCurrentMonthData &&
        comparisonCurrentMonthData.length > 0 &&
        comparisonPreviousMonthData &&
        comparisonPreviousMonthData.length > 0;

      if (
        !hasData &&
        !getComparisonDataLoading &&
        !hasAttemptedComparisonFetchRef.current
      ) {
        hasAttemptedComparisonFetchRef.current = true;
        getComparisonData(budgetId);
      }

      if (hasData) {
        hasAttemptedComparisonFetchRef.current = false;
      }
    } else if (!showLastMonth) {
      hasAttemptedComparisonFetchRef.current = false;
    }
  }, [
    showLastMonth,
    budgetId,
    getComparisonData,
    comparisonCurrentMonthData,
    comparisonPreviousMonthData,
    getComparisonDataLoading,
  ]);

  React.useEffect(() => {
    if (
      isTransitioning &&
      !getBudgetChartDataLoading &&
      !getComparisonDataLoading
    ) {
      const timer = setTimeout(() => {
        setIsTransitioning(false);
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [isTransitioning, getBudgetChartDataLoading, getComparisonDataLoading]);

  const displayData: CategoryWithTransactions[] = useMemo(() => {
    if (isTransitioning) {
      return [];
    }
    if (budgetId && budgetChartData && budgetChartData.length > 0) {
      return budgetChartData as CategoryWithTransactions[];
    }
    return [];
  }, [budgetId, budgetChartData, isTransitioning]);

  const comparisonDisplayData: CategoryWithTransactions[] = useMemo(() => {
    if (isTransitioning) {
      return [];
    }
    if (comparisonCurrentMonthData && comparisonCurrentMonthData.length > 0) {
      return comparisonCurrentMonthData as CategoryWithTransactions[];
    }
    return [];
  }, [comparisonCurrentMonthData, isTransitioning]);

  const previousDisplayData: CategoryWithTransactions[] = useMemo(() => {
    if (isTransitioning) {
      return [];
    }
    if (comparisonPreviousMonthData && comparisonPreviousMonthData.length > 0) {
      return comparisonPreviousMonthData as CategoryWithTransactions[];
    }
    return [];
  }, [comparisonPreviousMonthData, isTransitioning]);

  if (!budgetId) {
    return null;
  }

  // Determine if we have data to show
  const hasCurrentMonthData = displayData.length > 0;
  const hasComparisonData =
    comparisonDisplayData.length > 0 && previousDisplayData.length > 0;

  const isLoading =
    isTransitioning ||
    (showLastMonth ? getComparisonDataLoading : getBudgetChartDataLoading);

  // Only show graph if we have data (not just when loading)
  // Hide completely when there's no data and not loading
  if (!isLoading) {
    if (showLastMonth) {
      // For comparison view, need both datasets
      if (!hasComparisonData) {
        return null;
      }
    } else {
      // For current month view, need current month data
      if (!hasCurrentMonthData) {
        return null;
      }
    }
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

        {isLoading ? (
          <BudgetChartSkeleton />
        ) : showLastMonth ? (
          hasComparisonData ? (
            <CategoryComparisonChart
              budgetId={budgetId}
              currentMonthData={comparisonDisplayData}
              previousMonthData={previousDisplayData}
              onCategoryPress={onCategoryPress}
            />
          ) : null
        ) : hasCurrentMonthData ? (
          <CategoryBudgetChart
            budgetId={budgetId}
            displayData={displayData}
            onCategoryPress={onCategoryPress}
            onCategoryLongPress={onCategoryLongPress}
          />
        ) : null}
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
