import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import React, {useState, useEffect, useMemo} from 'react';
import useBankAccountsStyles from '../../styles/useBankAccountsStyles';
import {useTheme} from '../../../../hooks';
import TransactionItem from './TransactionItem';
import {Transaction} from '../../types';
import {
  useGetBankTransactions,
  useDuplicateDetection,
  useGetRecentTransactions,
} from '../../hooks';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {format, parseISO, isSameDay, isToday, isYesterday} from 'date-fns';
import {mockTransactions} from '../../utils/mockTransactions';

interface TransactionsListProps {
  accountId?: string;
  itemId?: string;
  onViewAllPress?: () => void;
  maxTransactions?: number;
  showHeader?: boolean;
}

interface GroupedTransaction {
  title: string;
  data: Transaction[];
  date: Date;
}

const TransactionsList: React.FC<TransactionsListProps> = ({
  accountId,
  itemId,
  onViewAllPress,
  maxTransactions = 5,
  showHeader = true,
}) => {
  const {styles} = useBankAccountsStyles();
  const {Colors} = useTheme();
  const [refreshing, setRefreshing] = useState(false);

  const {
    transactions: apiTransactions,
    isFetchingTransactions,
    fetchTransactions,
    error: transactionsError,
  } = useGetBankTransactions();

  const {
    recentTransactions,
    isRecentTransactionLoading,
    getRecentTransactions,
    error: recentTransactionsError,
  } = useGetRecentTransactions(itemId || '');

  const transactions = useMemo(() => {
    if (itemId) {
      return recentTransactions || [];
    }
    return apiTransactions;
  }, [itemId, recentTransactions, apiTransactions]);

  const {detectedDuplicates, detectInTransactions, isDetecting} =
    useDuplicateDetection();

  const filteredTransactions = useMemo(() => {
    let filtered = transactions || [];

    if (accountId) {
      filtered = filtered.filter(t => t.accountId === accountId);
    }

    return filtered.slice(0, maxTransactions);
  }, [transactions, accountId, maxTransactions]);

  // Group transactions by date
  const groupedTransactions = useMemo(() => {
    const groups: GroupedTransaction[] = [];
    const dateMap = new Map<string, Transaction[]>();

    filteredTransactions.forEach(transaction => {
      try {
        const date = parseISO(transaction.date);
        const dateKey = format(date, 'yyyy-MM-dd');

        if (!dateMap.has(dateKey)) {
          dateMap.set(dateKey, []);
        }
        dateMap.get(dateKey)!.push(transaction);
      } catch (error) {
        console.error('Error parsing transaction date:', error);
      }
    });

    // Convert map to array and sort by date (newest first)
    Array.from(dateMap.entries())
      .sort((a, b) => new Date(b[0]).getTime() - new Date(a[0]).getTime())
      .forEach(([dateKey, transactions]) => {
        const date = new Date(dateKey);
        let title = format(date, 'EEEE, MMMM dd');

        // Special formatting for today and yesterday
        if (isToday(date)) {
          title = 'Today';
        } else if (isYesterday(date)) {
          title = 'Yesterday';
        }

        groups.push({
          title,
          data: transactions,
          date,
        });
      });

    return groups;
  }, [filteredTransactions]);

  // Detect duplicates when transactions change
  useEffect(() => {
    if (filteredTransactions.length > 0) {
      detectInTransactions(filteredTransactions);
    }
  }, [filteredTransactions]);

  // Check if a transaction is a duplicate
  const getDuplicateInfo = (transactionId: string) => {
    const duplicate = detectedDuplicates.find(
      dup =>
        dup.transaction1.transactionId === transactionId ||
        dup.transaction2.transactionId === transactionId,
    );

    if (duplicate) {
      return {
        isDuplicate: true,
        similarity: Math.round(duplicate.similarityScore),
      };
    }

    return {isDuplicate: false, similarity: 0};
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      if (itemId) {
        await getRecentTransactions();
      } else {
        await fetchTransactions();
      }
    } catch (error) {
      console.error('Error refreshing transactions:', error);
    } finally {
      setRefreshing(false);
    }
  };

  const handleTransactionPress = (transaction: Transaction) => {
    // Navigate to transaction details or show bottom sheet
    console.log('Transaction pressed:', transaction);
  };

  const renderTransaction = (transaction: Transaction, isLast: boolean) => {
    const {isDuplicate, similarity} = getDuplicateInfo(
      transaction.transactionId,
    );

    return (
      <TransactionItem
        isLast={isLast}
        item={transaction}
        onPress={handleTransactionPress}
        key={transaction.transactionId}
        duplicateSimilarity={similarity}
        showDuplicateWarning={isDuplicate}
      />
    );
  };

  const renderEmptyState = () => (
    <View style={styles.emptyTransactionsState}>
      {/* <Icon name="receipt-text-outline" size={40} color={Colors.textGrey} /> */}
      <Text style={styles.emptyTransactionsTitle}>No Transactions Yet</Text>
      <Text style={styles.emptyTransactionsMessage}>
        Transactions will appear here once your account syncs
      </Text>
    </View>
  );

  const renderErrorState = () => {
    // Determine which error to display based on the active data source
    const errorMessage = itemId
      ? recentTransactionsError
      : transactionsError?.errorMessage;

    return (
      <View style={styles.emptyTransactionsState}>
        <Icon name="alert-circle-outline" size={40} color={Colors.lightRed} />
        <Text style={styles.emptyTransactionsTitle}>Failed to Load</Text>
        <Text style={styles.emptyTransactionsMessage}>
          {errorMessage || 'Unable to fetch transactions'}
        </Text>
        {/* <TouchableOpacity
          style={styles.retryButton}
          onPress={itemId ? getRecentTransactions : fetchTransactions}
          activeOpacity={0.7}>
          <Icon name="refresh" size={16} color={Colors.white} />
          <Text style={styles.retryButtonText}>Retry</Text>
        </TouchableOpacity> */}
      </View>
    );
  };

  const isLoading = itemId
    ? isRecentTransactionLoading
    : isFetchingTransactions;
  const hasError = itemId ? recentTransactionsError : transactionsError;

  if (isLoading && filteredTransactions.length === 0) {
    return (
      <>
        <Text style={styles.simpleHeaderTitle}>Recent Transactions</Text>
        <View style={styles.transactionsLoadingContainer}>
          <ActivityIndicator size="large" color={Colors.primaryColor} />
          <Text style={styles.loadingText}>Loading transactions...</Text>
        </View>
      </>
    );
  }

  if (hasError && filteredTransactions.length === 0) {
    return renderErrorState();
  }

  return (
    <>
      <Text style={styles.simpleHeaderTitle}>Recent Transactions</Text>
      {groupedTransactions.length === 0 ? (
        renderEmptyState()
      ) : (
        <FlatList
          data={groupedTransactions}
          showsVerticalScrollIndicator={false}
          keyExtractor={(item, index) => `group-${index}`}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={handleRefresh}
              tintColor={Colors.primaryColor}
              colors={[Colors.primaryColor]}
            />
          }
          renderItem={({item: group}) => (
            <View style={styles.transactionGroup}>
              {group.data.map((transaction, index) =>
                renderTransaction(transaction, index === group.data.length - 1),
              )}
            </View>
          )}
          ListFooterComponent={
            onViewAllPress && filteredTransactions.length >= maxTransactions ? (
              <TouchableOpacity
                style={styles.viewAllTransactionsButton}
                onPress={onViewAllPress}
                activeOpacity={0.7}>
                <Text style={styles.viewAllTransactionsText}>
                  View All Transactions
                </Text>
                <Icon
                  name="chevron-right"
                  size={20}
                  color={Colors.primaryColor}
                />
              </TouchableOpacity>
            ) : null
          }
        />
      )}
    </>
  );
};

export default TransactionsList;
