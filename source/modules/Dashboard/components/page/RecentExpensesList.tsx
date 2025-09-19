import React from 'react';
import {View, Text} from 'react-native';
import {RecentExpense} from '../../../Expenses/types';
import {scale} from '../../../../theme/scale';
import RecentExpensesCard from './RecentExpensesCard';
import useDashboardStyle from '../../styles/useDashboardStyle';

interface IRecentExpensesList {
  recentExpenses: RecentExpense[];
}

const RecentExpensesList: React.FC<IRecentExpensesList> = ({
  recentExpenses,
}) => {
  const {styles} = useDashboardStyle();

  if (recentExpenses.length === 0) {
    return (
      <View testID="no-data" style={styles.noRecentExpensesContainer}>
        <Text
          testID="no-expeses-txt"
          numberOfLines={1}
          style={styles.noRecentExpenseText}>
          No recent expenses found.
        </Text>
      </View>
    );
  }

  return (
    <View style={{marginTop: scale(10)}}>
      {recentExpenses?.map((item, index) => (
        <RecentExpensesCard
          key={index}
          data={item}
          testID={`recent-expeses-${index}`}
        />
      ))}
    </View>
  );
};

export default RecentExpensesList;
