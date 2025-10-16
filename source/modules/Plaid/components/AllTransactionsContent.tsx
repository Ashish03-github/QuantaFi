/**
 * AllTransactionsContent Component (Refactored)
 * Content for the All Transactions bottom sheet
 * Displays all transactions with import options for historical data
 *
 * Requirements: 1.2, 1.6 - Historical Transaction Import & Duplicate Detection
 */

import React, {useState, useMemo} from 'react';
import {View, Text, StyleSheet, FlatList, RefreshControl, ScrollView} from 'react-native';
import {useTheme} from '../../../hooks';
import {scale, verticalScale} from '../../../theme/scale';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../../theme/theme.type';
import {Transaction} from '../types';
import TransactionItem from './AccountDetails/TransactionItem';
import {format, parseISO, isToday, isYesterday, subMonths} from 'date-fns';
import {useGetBankTransactions, useDuplicateDetection} from '../hooks';
import {mockTransactions} from '../utils/mockTransactions';
import {
  TransactionListHeader,
  TransactionEmptyState,
  TransactionErrorState,
  TransactionLoadingState,
  TimeRange,
} from './AllTransactions';

interface AllTransactionsContentProps {
  itemId?: string;
  accountId?: string;
  onImport?: (months: number) => void;
  useMockData?: boolean; // Keep for backward compatibility, default to false
}

interface GroupedTransaction {
  title: string;
  data: Transaction[];
}

const AllTransactionsContent: React.FC<AllTransactionsContentProps> = ({
  itemId,
  accountId,
  onImport,
  useMockData = false,
}) => {
  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  const [refreshing, setRefreshing] = useState(false);
  const [showImportOptions, setShowImportOptions] = useState(false);
  const [timeRange, setTimeRange] = useState<TimeRange>('3months');

  // Fetch transactions (or use mock data)
  const {
    transactions: apiTransactions,
    isFetchingTransactions,
    fetchTransactions,
    error: transactionsError,
  } = useGetBankTransactions();

  // Use mock data only if explicitly enabled, otherwise use API data (default)
  // The API data is now transformed to include all required UI fields
  const transactions = useMockData ? mockTransactions : apiTransactions;

  // Duplicate detection
  const {detectedDuplicates} = useDuplicateDetection();

  // Filter transactions by account/item if specified and by time range
  const filteredTransactions = useMemo(() => {
    let filtered = transactions;

    if (accountId) {
      filtered = filtered.filter(t => t.accountId === accountId);
    }

    // Filter by time range
    const now = new Date();
    const monthsToSubtract = timeRange === '3months' ? 3 : 6;
    const cutoffDate = subMonths(now, monthsToSubtract);

    filtered = filtered.filter(t => {
      const transactionDate = parseISO(t.date);
      return transactionDate >= cutoffDate;
    });

    return filtered;
  }, [transactions, accountId, timeRange]);

  // Group transactions by date
  const groupedTransactions = useMemo(() => {
    const groups: {[key: string]: Transaction[]} = {};

    filteredTransactions.forEach(transaction => {
      const date = parseISO(transaction.date);
      let dateKey: string;

      if (isToday(date)) {
        dateKey = 'Today';
      } else if (isYesterday(date)) {
        dateKey = 'Yesterday';
      } else {
        dateKey = format(date, 'EEEE, MMM d, yyyy');
      }

      if (!groups[dateKey]) {
        groups[dateKey] = [];
      }
      groups[dateKey].push(transaction);
    });

    return Object.entries(groups).map(([title, data]) => ({
      title,
      data,
    }));
  }, [filteredTransactions]);

  const getDuplicateInfo = (transactionId: string) => {
    const duplicatePair = detectedDuplicates.find(
      pair =>
        pair.transaction1.transactionId === transactionId ||
        pair.transaction2.transactionId === transactionId,
    );

    if (duplicatePair) {
      return {
        isDuplicate: true,
        similarity: duplicatePair.similarityScore,
      };
    }

    return {isDuplicate: false, similarity: 0};
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchTransactions();
    setRefreshing(false);
  };

  const handleTransactionPress = (transaction: Transaction) => {
    console.log('Transaction pressed:', transaction);
  };

  const handleReviewDuplicates = () => {
    console.log('Review duplicates pressed');
    // Navigate to duplicates review screen
  };

  const renderTransaction = (transaction: Transaction, isLast: boolean) => {
    const {isDuplicate, similarity} = getDuplicateInfo(transaction.transactionId);

    return (
      <TransactionItem
        key={transaction.transactionId}
        item={transaction}
        onPress={handleTransactionPress}
        showDuplicateWarning={isDuplicate}
        duplicateSimilarity={similarity}
        isLast={isLast}
      />
    );
  };

  // Loading state
  if (isFetchingTransactions && filteredTransactions.length === 0) {
    return <TransactionLoadingState />;
  }

  // Render header
  const renderHeader = () => (
    <TransactionListHeader
      selectedRange={timeRange}
      onRangeChange={setTimeRange}
      duplicateCount={detectedDuplicates.length}
      onReviewDuplicates={handleReviewDuplicates}
    />
  );

  return (
    <View style={styles.container}>
      {/* Error State */}
      {transactionsError && filteredTransactions.length === 0 ? (
        <ScrollView
          style={styles.container}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}>
          <TransactionErrorState
            errorMessage={transactionsError?.errorMessage}
            onRetry={fetchTransactions}
          />
        </ScrollView>
      ) : groupedTransactions.length === 0 ? (
        /* Empty State */
        <ScrollView
          style={styles.container}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}>
          {renderHeader()}
          <TransactionEmptyState
            onImportPress={() => setShowImportOptions(true)}
          />
        </ScrollView>
      ) : (
        /* Transactions List */
        <FlatList
          data={groupedTransactions}
          showsVerticalScrollIndicator={false}
          keyExtractor={(item, index) => `group-${index}`}
          contentContainerStyle={styles.listContent}
          ListHeaderComponent={renderHeader}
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
              <View style={styles.transactionDateHeader}>
                <Text style={styles.transactionDateText}>{group.title}</Text>
                <View style={styles.transactionDateBadge}>
                  <Text style={styles.transactionDateBadgeText}>
                    {group.data.length}
                  </Text>
                </View>
              </View>
              {group.data.map((transaction, index) =>
                renderTransaction(transaction, index === group.data.length - 1),
              )}
            </View>
          )}
        />
      )}
    </View>
  );
};

const stylesFn = (
  Colors: ThemeColors,
  Fonts: ThemeFonts,
  Layout: ThemeLayout,
) =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    scrollContent: {
      paddingHorizontal: scale(16),
      paddingBottom: verticalScale(20),
    },
    listContent: {
      paddingHorizontal: scale(4),
      paddingBottom: verticalScale(20),
    },
    // Transaction Groups
    transactionGroup: {
      marginBottom: verticalScale(16),
    },
    transactionDateHeader: {
      ...Layout.row,
      ...Layout.alignItemsCenter,
      ...Layout.justifyContentBetween,
      paddingVertical: verticalScale(10),
      marginBottom: verticalScale(8),
      borderBottomWidth: 1,
      borderBottomColor: 'rgba(136, 225, 250, 0.08)',
    },
    transactionDateText: {
      ...Fonts.sz13,
      ...Fonts.font600,
      color: Colors.textGrey,
      textTransform: 'capitalize',
    },
    transactionDateBadge: {
      backgroundColor: 'rgba(136, 225, 250, 0.15)',
      paddingHorizontal: scale(8),
      paddingVertical: verticalScale(3),
      borderRadius: scale(10),
    },
    transactionDateBadgeText: {
      ...Fonts.sz11,
      ...Fonts.font600,
      color: Colors.primaryColor,
    },
  });

export default AllTransactionsContent;
