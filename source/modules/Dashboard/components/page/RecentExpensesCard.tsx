import {View, Text} from 'react-native';
import React from 'react';
import useDashboardStyle from '../../styles/useDashboardStyle';
import {Wrench} from '../../assets';
import {useTheme} from '../../../../hooks';
import {
  RecentExpense,
  RecentExpensesResponse,
} from '../../../../hooks/index.type';

interface IRecentExpensesCard {
  data: RecentExpense;
  key?: number;
  testID?: string;
}

const RecentExpensesCard: React.FC<IRecentExpensesCard> = ({
  data,
  key,
  testID,
}) => {
  const {styles} = useDashboardStyle();
  const {Colors} = useTheme();
  return (
    <View testID={testID} style={styles.recentExpensesItemContainer}>
      <View style={styles.wrenchContainer}>
        <View style={styles.wrenchIconContainer}>
          <Wrench color={Colors.primaryColor} />
        </View>
      </View>

      <View style={styles.expensesDetailsContainer}>
        <Text numberOfLines={1} style={styles.recentExpencesText}>
          {data.category}
        </Text>
        <Text numberOfLines={1} style={styles.recentExpense}>
          {data.source}
        </Text>
      </View>

      <View style={styles.recentExpenseAmountContainer}>
        <Text numberOfLines={1} style={styles.recentExpensesAmountText}>
          ${data.amount}
        </Text>
      </View>
    </View>
  );
};

export default RecentExpensesCard;
