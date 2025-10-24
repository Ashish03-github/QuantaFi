/**
 * AllTransactionsContent Component (Refactored)
 * Content for the All Transactions bottom sheet
 * Displays all transactions with import options for historical data
 *
 * Requirements: 1.2, 1.6 - Historical Transaction Import & Duplicate Detection
 */

import React, {useState, useMemo, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  RefreshControl,
  ScrollView,
  Animated,
} from 'react-native';
import {useTheme} from '../../../hooks';
import {scale, verticalScale} from '../../../theme/scale';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../../theme/theme.type';
import {Transaction} from '../types';
import TransactionItem from './AccountDetails/TransactionItem';
import {format, parseISO, isToday, isYesterday, subMonths} from 'date-fns';
import {
  useGetBankTransactions,
  useDuplicateDetection,
  useGetInstitutionAccounts,
} from '../hooks';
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
  isImporting?: boolean; // Flag to indicate import in progress
  importProgress?: {
    current: number;
    total: number;
  };
}

interface GroupedTransaction {
  title: string;
  data: Transaction[];
}

interface ImportProgressProps {
  current: number;
  total: number;
  timeRange: TimeRange;
  Colors: ThemeColors;
  Fonts: ThemeFonts;
}

/**
 * Simple Import Progress Indicator
 * Clean progress bar with minimal design
 */
const ImportProgressIndicator: React.FC<ImportProgressProps> = ({
  current,
  total,
  timeRange,
  Colors,
  Fonts,
}) => {
  const progressAnim = React.useRef(new Animated.Value(0)).current;

  const percentage = total > 0 ? (current / total) * 100 : 0;
  const timeRangeText = timeRange === '3months' ? '3 Months' : '6 Months';
  const isComplete = current >= total && total > 0;

  useEffect(() => {
    Animated.timing(progressAnim, {
      toValue: percentage,
      duration: 400,
      useNativeDriver: false,
    }).start();
  }, [percentage]);

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 100],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={progressStyles.container}>
      {/* Header Info */}
      <View style={progressStyles.header}>
        <Text
          style={[
            progressStyles.title,
            {color: Colors.white, ...Fonts.sz13, ...Fonts.font600},
          ]}>
          {isComplete ? '✓ Import Complete' : 'Importing Transactions'}
        </Text>
        <Text
          style={[
            progressStyles.count,
            {color: Colors.primaryColor, ...Fonts.sz13, ...Fonts.font700},
          ]}>
          {current.toLocaleString()} / {total.toLocaleString()}
        </Text>
      </View>

      {/* Progress Bar */}
      <View
        style={[
          progressStyles.progressTrack,
          {backgroundColor: 'rgba(136, 225, 250, 0.15)'},
        ]}>
        <Animated.View
          style={[
            progressStyles.progressFill,
            {
              width: progressWidth,
              backgroundColor: isComplete ? '#2ED573' : Colors.primaryColor,
            },
          ]}
        />
      </View>

      {/* Progress Info */}
      <View style={progressStyles.footer}>
        <Text
          style={[
            progressStyles.infoText,
            {color: Colors.textGrey, ...Fonts.sz11, ...Fonts.font500},
          ]}>
          {timeRangeText}
        </Text>
        <Text
          style={[
            progressStyles.percentage,
            {color: Colors.textGrey, ...Fonts.sz11, ...Fonts.font600},
          ]}>
          {percentage.toFixed(0)}%
        </Text>
      </View>
    </View>
  );
};

const progressStyles = StyleSheet.create({
  container: {
    // paddingHorizontal: scale(16),
    paddingVertical: verticalScale(12),
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: verticalScale(8),
  },
  title: {},
  count: {},
  progressTrack: {
    height: verticalScale(8),
    borderRadius: scale(4),
    overflow: 'hidden',
    marginBottom: verticalScale(6),
  },
  progressFill: {
    height: '100%',
    borderRadius: scale(4),
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  infoText: {},
  percentage: {},
});

const AllTransactionsContent: React.FC<AllTransactionsContentProps> = ({
  itemId,
  accountId,
  onImport,
  useMockData = false,
  isImporting = false,
  importProgress,
}) => {
  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  const [refreshing, setRefreshing] = useState(false);
  const [showImportOptions, setShowImportOptions] = useState(false);
  const [timeRange, setTimeRange] = useState<TimeRange>('3months');
  const [selectedAccountId, setSelectedAccountId] = useState<string>('');

  // Fetch institution accounts if itemId is provided
  const {accounts, isFetchingAccounts, fetchAccounts} =
    useGetInstitutionAccounts(itemId || '');

  // Calculate estimated total based on time range (for demo purposes)
  // In production, this would come from the API or actual data
  const estimatedTotal = useMemo(() => {
    if (importProgress?.total) {
      return importProgress.total;
    }
    // Fallback estimation based on time range
    return timeRange === '3months' ? 3000 : 6000;
  }, [timeRange, importProgress]);

  // Fetch transactions (or use mock data)
  const {
    fetchTransactions,
    isFetchingTransactions,
    error: transactionsError,
    transactions: apiTransactions,
  } = useGetBankTransactions();

  const transactions = useMockData ? mockTransactions : apiTransactions;
  const {detectedDuplicates} = useDuplicateDetection();

  // Debug logging for filtering
  console.log('🔍 Transaction Filtering Debug:', {
    itemId,
    accountId,
    selectedAccountId,
    totalTransactions: transactions.length,
    institutionAccountsCount: accounts.length,
    timeRange,
  });

  const filteredTransactions = useMemo(() => {
    let filtered = transactions;
    
    // Step 1: Filter by institution accounts (if itemId is provided)
    if (itemId && accounts.length > 0) {
      const institutionAccountIds = accounts.map(acc => acc.accountId);
      filtered = filtered.filter(t => institutionAccountIds.includes(t.accountId));
      console.log(`🏦 Filtered by institution accounts (${itemId}): ${filtered.length} transactions`);
    }
    
    // Step 2: Filter by specific account (if selected)
    if (accountId) {
      // If accountId prop is provided, filter by that specific account
      filtered = filtered.filter(t => t.accountId === accountId);
      console.log(`💳 Filtered by accountId prop (${accountId}): ${filtered.length} transactions`);
    } else if (selectedAccountId) {
      // If no accountId prop but selectedAccountId from dropdown, filter by that
      filtered = filtered.filter(t => t.accountId === selectedAccountId);
      console.log(`💳 Filtered by selectedAccountId (${selectedAccountId}): ${filtered.length} transactions`);
    }
    // If neither accountId prop nor selectedAccountId, show all accounts from the institution
    
    // Step 3: Filter by time range
    const now = new Date();
    const monthsToSubtract = timeRange === '3months' ? 3 : 6;
    const cutoffDate = subMonths(now, monthsToSubtract);

    filtered = filtered.filter(t => {
      const transactionDate = parseISO(t.date);
      return transactionDate >= cutoffDate;
    });

    console.log('📊 Final Filtering Results:', {
      originalCount: transactions.length,
      itemId,
      accountIdProp: accountId,
      selectedAccountId,
      institutionAccountsCount: accounts.length,
      afterInstitutionFilter: itemId && accounts.length > 0 ? transactions.filter(t => accounts.some(acc => acc.accountId === t.accountId)).length : transactions.length,
      afterAccountFilter: filtered.length,
      finalCount: filtered.length,
    });

    return filtered;
  }, [transactions, itemId, accountId, selectedAccountId, timeRange, accounts]);

  // Handle account filter change
  const handleAccountChange = (newAccountId: string) => {
    // If we have a specific accountId prop, only allow switching to "All Accounts" (empty string)
    if (accountId && newAccountId !== '') {
      console.log('⚠️ Cannot change account when specific accountId is provided');
      return;
    }
    
    // If "All Accounts" is selected (empty string), clear the selection
    if (newAccountId === '') {
      setSelectedAccountId('');
      console.log('📋 Showing all accounts from institution');
    } else {
      setSelectedAccountId(newAccountId);
      console.log(`💳 Filtering by account: ${newAccountId}`);
    }
  };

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
    const {isDuplicate, similarity} = getDuplicateInfo(
      transaction.transactionId,
    );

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

  // Render header with optional progress indicator
  const renderHeader = () => (
    <>
      <TransactionListHeader
        itemId={itemId}
        accounts={accounts}
        selectedRange={timeRange}
        onRangeChange={setTimeRange}
        selectedAccountId={accountId || selectedAccountId}
        onAccountChange={handleAccountChange}
        isLoadingAccounts={isFetchingAccounts}
        duplicateCount={detectedDuplicates.length}
        onReviewDuplicates={handleReviewDuplicates}
      />

      {/* Show progress indicator when importing */}
      {/* {isImporting && importProgress && (
        <ImportProgressIndicator
          current={importProgress.current}
          total={importProgress.total || estimatedTotal}
          timeRange={timeRange}
          Colors={Colors}
          Fonts={Fonts}
        />
      )} */}
    </>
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
        <View style={styles.container}>
          {renderHeader()}
          <TransactionEmptyState
            onImportPress={() => setShowImportOptions(true)}
          />
        </View>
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
