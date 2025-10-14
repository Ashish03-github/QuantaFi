import {View, Text, FlatList} from 'react-native';
import React from 'react';
import useBankAccountsStyles from '../../styles/useBankAccountsStyles';
import {useTheme} from '../../../../hooks';
import TransactionItem from './TransactionItem';

interface Transaction {
  id: number;
  name?: string;
  category?: string;
  amount?: string;
  date?: string;
}

interface TransactionsListProps {
  transactions?: Transaction[];
  onViewAllPress?: () => void;
}

const TransactionsList: React.FC<TransactionsListProps> = ({
  transactions,
  onViewAllPress,
}) => {
  const {styles} = useBankAccountsStyles();
  const {Colors} = useTheme();

  // Mock data if no transactions provided
  const displayTransactions = transactions || [
    {id: 1},
    {id: 2},
    {id: 3},
    {id: 4},
    {id: 5},
  ];

  return (
    <>
      <View style={styles.transactionsHeaderContainer}>
        <Text style={styles.connectedAccountsText}>Transactions</Text>
        <Text
          style={[styles.connectedAccountsText, styles.transactionsViewAllText]}
          onPress={onViewAllPress}>
          All Transactions
        </Text>
      </View>

      <FlatList
        data={displayTransactions}
        showsVerticalScrollIndicator={false}
        keyExtractor={item => item.id.toString()}
        renderItem={({item}) => <TransactionItem item={item} />}
      />
    </>
  );
};

export default TransactionsList;
