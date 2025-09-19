import React from 'react';
import {View, Text} from 'react-native';
import {CategoryExpenditure} from '../../../../hooks/index.type';
import useDashboardStyle from '../../styles/useDashboardStyle';
import BudgetCircularChart from './BudgetCircularChart';
import BudgetCategoryItem from './BudgetCategoryItem';
import {scale} from '../../../../theme/scale';

interface IBudgetGraphSection {
  budgetSummary: CategoryExpenditure[];
  isLoading: boolean;
}

const BudgetGraphSection: React.FC<IBudgetGraphSection> = ({
  budgetSummary,
  isLoading,
}) => {
  const {styles} = useDashboardStyle();

  if (!budgetSummary.length && !isLoading) {
    return (
      <View
        style={{
          height: scale(150),
          justifyContent: 'center',
          alignItems: 'center',
        }}>
        <Text style={styles.noRecentExpenseText}>
          No data available for this month.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.budgetGraphSectionContainer}>
      <View
        style={{
          flex: 0.5,
          justifyContent: 'center',
          alignItems: 'flex-start',
        }}>
        <BudgetCircularChart data={budgetSummary} />
      </View>
      <View style={styles.graphItemsContainer}>
        {budgetSummary.slice(0, 3).map((item, index) => (
          <BudgetCategoryItem key={index} item={item} index={index} />
        ))}
      </View>
    </View>
  );
};

export default BudgetGraphSection;
