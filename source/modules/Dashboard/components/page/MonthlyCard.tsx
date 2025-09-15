import {View, Text} from 'react-native';
import React from 'react';
import useDashboardStyle from '../../styles/useDashboardStyle';
import {MonthlyBudgetData} from '../../types';

interface CardData extends MonthlyBudgetData {
  color: string;
}

const MonthlyCard = ({cardData}: {cardData: CardData}) => {
  const {styles} = useDashboardStyle();
  return (
    <View style={[styles.cardContainer, {backgroundColor: cardData.color}]}>
      <Text ellipsizeMode="tail" numberOfLines={1} style={styles.cardMonthText}>
        {cardData.month}
      </Text>
      <View style={styles.budgetAndExpensesDetailsContainer}>
        <View>
          <Text numberOfLines={1} style={styles.cardCategoryText}>
            Budget
          </Text>
          <Text
            ellipsizeMode="tail"
            numberOfLines={1}
            style={styles.cardAmountText}>
            ${cardData.totalBudget}
          </Text>
        </View>

        <View style={styles.cardSeprator} />

        <View>
          <Text numberOfLines={1} style={styles.cardCategoryText}>
            Expenses
          </Text>
          <Text
            ellipsizeMode="tail"
            numberOfLines={1}
            style={styles.cardAmountText}>
            ${cardData.totalExpenses}
          </Text>
        </View>
      </View>
    </View>
  );
};

export default MonthlyCard;
