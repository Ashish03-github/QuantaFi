import React from 'react';
import {View} from 'react-native';
import useDashboardStyle from '../../styles/useDashboardStyle';
import BudgetSectionSkeleton from './BudgetSectionSkeleton';
import BudgetSectionHeader from './BudgetSectionHeader';
import BudgetGraphSection from './BudgetGraphSection';
import {useBudgetSectionController} from '../../controllers';

interface IBudgetSection {
  loading: boolean;
}

const BudgetSection: React.FC<IBudgetSection> = ({loading}) => {
  const {styles} = useDashboardStyle();
  const {
    isBudgetSummaryLoading,
    budgetSummary,
    months,
    selectedMonth,
    setSelectedMonth,
    currentMonth,
  } = useBudgetSectionController();

  return (
    <View style={styles.budgetSectionContainer}>
      {loading && isBudgetSummaryLoading ? (
        <BudgetSectionSkeleton testID="mockSkeleton" />
      ) : (
        <>
          <BudgetSectionHeader
            months={months}
            selectedMonth={selectedMonth}
            currentMonth={currentMonth}
            onMonthChange={setSelectedMonth}
          />
          <BudgetGraphSection
            budgetSummary={budgetSummary}
            isLoading={isBudgetSummaryLoading}
          />
        </>
      )}
    </View>
  );
};

export default BudgetSection;
