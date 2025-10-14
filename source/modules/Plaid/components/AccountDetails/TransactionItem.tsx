import {View, Text} from 'react-native';
import React from 'react';
import useBankAccountsStyles from '../../styles/useBankAccountsStyles';

interface Transaction {
  id: number;
  name?: string;
  category?: string;
  amount?: string;
  date?: string;
}

interface TransactionItemProps {
  item: Transaction;
}

const TransactionItem: React.FC<TransactionItemProps> = ({item}) => {
  const {styles} = useBankAccountsStyles();

  return (
    <View style={styles.transactionItemContainer}>
      <View style={styles.transactionLeftSection}>
        <Text style={styles.transactionName}>
          {item.name || 'Starbucks'}
        </Text>
        <Text style={styles.transactionCategory}>
          {item.category
            ? item.category.toLocaleLowerCase().split('_').join(' ')
            : 'food and drink'}
        </Text>
      </View>
      <View style={styles.transactionRightSection}>
        <Text style={styles.transactionName}>
          {item.amount || '-$45.80'}
        </Text>
        <Text style={styles.transactionCategory}>
          {item.date || 'Sept 25'}
        </Text>
      </View>
    </View>
  );
};

export default TransactionItem;

