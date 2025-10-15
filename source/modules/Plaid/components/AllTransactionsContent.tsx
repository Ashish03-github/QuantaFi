/**
 * AllTransactionsContent Component
 * Content for the All Transactions bottom sheet
 * Displays all transactions with import options for historical data
 *
 * Requirements: 1.2, 1.6 - Historical Transaction Import & Duplicate Detection
 */

import React, {useState, useMemo} from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
  ScrollView,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import LinearGradient from 'react-native-linear-gradient';
import {useTheme} from '../../../hooks';
import {scale, verticalScale} from '../../../theme/scale';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../../theme/theme.type';
import {Transaction} from '../types';
import TransactionItem from './AccountDetails/TransactionItem';
import {format, parseISO, isToday, isYesterday, subMonths} from 'date-fns';
import {useGetBankTransactions, useDuplicateDetection} from '../hooks';
import {mockTransactions} from '../utils/mockTransactions';
import {SCREEN_WIDTH} from '../../../theme/layout';

interface AllTransactionsContentProps {
  itemId?: string;
  accountId?: string;
  onImport?: (months: number) => void;
  useMockData?: boolean;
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
  const [timeRange, setTimeRange] = useState<'3months' | '6months'>('3months');

  // Fetch transactions (or use mock data)
  const {
    transactions: apiTransactions,
    isFetchingTransactions,
    fetchTransactions,
    error: transactionsError,
  } = useGetBankTransactions();

  // Use mock data if enabled, otherwise use API data
  const transactions = useMockData ? mockTransactions : apiTransactions;

  // Duplicate detection
  const {detectedDuplicates, detectInTransactions, isDetecting} =
    useDuplicateDetection();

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
    // Navigate to transaction details or show bottom sheet
    console.log('Transaction pressed:', transaction);
  };

  const handleImportPress = (months: number) => {
    setShowImportOptions(false);
    if (onImport) {
      onImport(months);
    }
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

  const renderEmptyState = () => (
    <View style={styles.emptyTransactionsState}>
      <Icon name="receipt-text-outline" size={64} color={Colors.textGrey} />
      <Text style={styles.emptyTransactionsTitle}>No Transactions Yet</Text>
      <Text style={styles.emptyTransactionsMessage}>
        Transactions will appear here once your account syncs
      </Text>
      <TouchableOpacity
        style={styles.importSuggestButton}
        onPress={() => setShowImportOptions(true)}
        activeOpacity={0.7}>
        <Icon name="download" size={20} color={Colors.primaryColor} />
        <Text style={styles.importSuggestText}>Import Historical Data</Text>
      </TouchableOpacity>
    </View>
  );

  const renderErrorState = () => (
    <View style={styles.emptyTransactionsState}>
      <Icon name="alert-circle-outline" size={64} color={Colors.lightRed} />
      <Text style={styles.emptyTransactionsTitle}>Failed to Load</Text>
      <Text style={styles.emptyTransactionsMessage}>
        {transactionsError?.errorMessage || 'Unable to fetch transactions'}
      </Text>
      <TouchableOpacity
        style={styles.retryButton}
        onPress={fetchTransactions}
        activeOpacity={0.7}>
        <Icon name="refresh" size={20} color={Colors.white} />
        <Text style={styles.retryButtonText}>Retry</Text>
      </TouchableOpacity>
    </View>
  );

  if (isFetchingTransactions && filteredTransactions.length === 0) {
    return (
      <View style={styles.container}>
        <View style={styles.transactionsLoadingContainer}>
          <ActivityIndicator size="large" color={Colors.primaryColor} />
          <Text style={styles.loadingText}>Loading transactions...</Text>
        </View>
      </View>
    );
  }

  // Render header section
  const renderHeader = () => (
    <View style={styles.headerSection}>
      {/* Time Range Filter Buttons */}
      <View style={styles.filterButtonsContainer}>
        <TouchableOpacity
          style={[
            styles.filterButton,
            timeRange === '3months' && styles.filterButtonActive,
          ]}
          onPress={() => setTimeRange('3months')}
          activeOpacity={0.7}>
          <Text
            style={[
              styles.filterButtonText,
              timeRange === '3months' && styles.filterButtonTextActive,
            ]}>
            3 Months
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.filterButton,
            timeRange === '6months' && styles.filterButtonActive,
          ]}
          onPress={() => setTimeRange('6months')}
          activeOpacity={0.7}>
          <Text
            style={[
              styles.filterButtonText,
              timeRange === '6months' && styles.filterButtonTextActive,
            ]}>
            6 Months
          </Text>
        </TouchableOpacity>
      </View>

      {/* Duplicate Alert */}
      {detectedDuplicates.length > 0 && (
        <View style={styles.duplicateAlertBanner}>
          <Icon name="alert" size={18} color={Colors.orange} />
          <Text style={styles.duplicateAlertText}>
            {detectedDuplicates.length} potential duplicate
            {detectedDuplicates.length > 1 ? 's' : ''} detected
          </Text>
          <TouchableOpacity activeOpacity={0.7}>
            <Text style={styles.duplicateAlertAction}>Review</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Transactions List */}
      {transactionsError && filteredTransactions.length === 0 ? (
        <ScrollView
          style={styles.container}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}>
          {renderErrorState()}
        </ScrollView>
      ) : groupedTransactions.length === 0 ? (
        <ScrollView
          style={styles.container}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}>
          {renderHeader()}
          {renderEmptyState()}
        </ScrollView>
      ) : (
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
      // width: SCREEN_WIDTH,
    },
    scrollContent: {
      paddingHorizontal: scale(16),
      paddingBottom: verticalScale(20),
    },
    headerSection: {
      // paddingHorizontal: scale(4),
      // paddingBottom: verticalScale(12),
      paddingVertical: verticalScale(8),
    },
    countRow: {
      marginBottom: verticalScale(12),
    },
    countText: {
      ...Fonts.sz16,
      ...Fonts.font600,
      color: Colors.textGrey,
    },

    // Filter Buttons
    filterButtonsContainer: {
      // flex: 1,
      gap: scale(8),
      ...Layout.row,
      ...Layout.justifyContentCenter,
      marginBottom: verticalScale(12),
    },
    filterButton: {
      // flex: 1,
      paddingVertical: verticalScale(6),
      paddingHorizontal: scale(40),
      borderRadius: scale(50),
      borderWidth: 1,
      borderColor: Colors.backgroundColor2,
      backgroundColor: Colors.backgroundColor2,
      ...Layout.alignItemsCenter,
      ...Layout.justifyContentCenter,
    },
    filterButtonActive: {
      borderColor: Colors.primaryColor,
      backgroundColor: 'rgba(136, 225, 250, 0.1)',
    },
    filterButtonText: {
      ...Fonts.sz14,
      ...Fonts.font600,
      color: Colors.white,
    },
    filterButtonTextActive: {
      color: Colors.primaryColor,
    },
    listContent: {
      paddingHorizontal: scale(4),
      paddingBottom: verticalScale(20),
    },

    // Duplicate Alert
    duplicateAlertBanner: {
      ...Layout.row,
      ...Layout.alignItemsCenter,
      backgroundColor: 'rgba(255, 123, 1, 0.1)',
      borderRadius: scale(12),
      padding: scale(12),
      marginBottom: verticalScale(12),
      gap: scale(8),
      borderWidth: 1,
      borderColor: 'rgba(255, 123, 1, 0.2)',
    },
    duplicateAlertText: {
      ...Fonts.sz12,
      ...Fonts.font400,
      color: Colors.orange,
      flex: 1,
    },
    duplicateAlertAction: {
      ...Fonts.sz12,
      ...Fonts.font600,
      color: Colors.orange,
      textDecorationLine: 'underline',
    },

    // Import Historical Button
    importHistoricalButton: {
      borderRadius: scale(12),
      overflow: 'hidden',
      marginBottom: verticalScale(8),
    },
    importButtonGradient: {
      padding: scale(14),
    },
    importButtonContent: {
      ...Layout.row,
      ...Layout.alignItemsCenter,
      ...Layout.justifyContentBetween,
    },
    importButtonLeft: {
      ...Layout.row,
      ...Layout.alignItemsCenter,
      flex: 1,
    },
    importButtonIcon: {
      width: scale(36),
      height: scale(36),
      borderRadius: scale(18),
      backgroundColor: 'rgba(136, 225, 250, 0.2)',
      ...Layout.justifyContentCenter,
      ...Layout.alignItemsCenter,
      marginRight: scale(12),
      borderWidth: scale(2),
      borderColor: Colors.primaryColor,
    },
    importButtonText: {
      ...Fonts.sz15,
      ...Fonts.font600,
      color: Colors.white,
    },

    // Import Options
    importOptionsContainer: {
      backgroundColor: Colors.backgroundColor2,
      borderRadius: scale(12),
      padding: scale(12),
      marginTop: verticalScale(8),
    },
    importOptionsTitle: {
      ...Fonts.sz13,
      ...Fonts.font600,
      color: Colors.textGrey,
      marginBottom: verticalScale(10),
      textTransform: 'uppercase',
      letterSpacing: 0.5,
    },
    importOptionCard: {
      marginBottom: verticalScale(8),
      borderRadius: scale(12),
      overflow: 'hidden',
    },
    importOptionGradient: {
      padding: scale(12),
    },
    importOptionContent: {
      ...Layout.row,
      ...Layout.alignItemsCenter,
      ...Layout.justifyContentBetween,
    },
    importOptionLeft: {
      ...Layout.row,
      ...Layout.alignItemsCenter,
      flex: 1,
    },
    importOptionIcon: {
      width: scale(40),
      height: scale(40),
      borderRadius: scale(20),
      backgroundColor: 'rgba(136, 225, 250, 0.2)',
      ...Layout.justifyContentCenter,
      ...Layout.alignItemsCenter,
      marginRight: scale(12),
      borderWidth: scale(1.5),
      borderColor: Colors.primaryColor,
    },
    importOptionTitle: {
      ...Fonts.sz15,
      ...Fonts.font700,
      color: Colors.white,
      marginBottom: verticalScale(2),
    },
    importOptionSubtext: {
      ...Fonts.sz12,
      ...Fonts.font400,
      color: Colors.textGrey,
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

    // Empty & Loading States
    emptyTransactionsState: {
      paddingVertical: verticalScale(60),
      ...Layout.alignItemsCenter,
      ...Layout.justifyContentCenter,
      backgroundColor: 'rgba(136, 225, 250, 0.03)',
      borderRadius: scale(20),
      marginHorizontal: scale(4),
      marginVertical: verticalScale(20),
      borderWidth: 2,
      borderStyle: 'dashed',
      borderColor: 'rgba(136, 225, 250, 0.2)',
    },
    emptyTransactionsTitle: {
      ...Fonts.sz20,
      ...Fonts.font700,
      color: Colors.white,
      marginTop: verticalScale(20),
      marginBottom: verticalScale(10),
      letterSpacing: 0.5,
    },
    emptyTransactionsMessage: {
      ...Fonts.sz14,
      ...Fonts.font400,
      color: Colors.textGrey,
      textAlign: 'center',
      paddingHorizontal: scale(50),
      lineHeight: scale(22),
      letterSpacing: 0.2,
      marginBottom: verticalScale(20),
    },
    importSuggestButton: {
      ...Layout.row,
      ...Layout.alignItemsCenter,
      backgroundColor: 'rgba(136, 225, 250, 0.15)',
      paddingHorizontal: scale(20),
      paddingVertical: verticalScale(12),
      borderRadius: scale(12),
      gap: scale(8),
      borderWidth: 1.5,
      borderColor: Colors.primaryColor,
    },
    importSuggestText: {
      ...Fonts.sz14,
      ...Fonts.font600,
      color: Colors.primaryColor,
    },
    transactionsLoadingContainer: {
      paddingVertical: verticalScale(80),
      ...Layout.alignItemsCenter,
      ...Layout.justifyContentCenter,
    },
    loadingText: {
      ...Fonts.sz15,
      ...Fonts.font500,
      color: Colors.primaryColor,
      marginTop: verticalScale(16),
      letterSpacing: 0.3,
    },
    retryButton: {
      ...Layout.row,
      ...Layout.alignItemsCenter,
      backgroundColor: Colors.primaryColor,
      paddingHorizontal: scale(24),
      paddingVertical: verticalScale(12),
      borderRadius: scale(12),
      marginTop: verticalScale(20),
      gap: scale(8),
    },
    retryButtonText: {
      ...Fonts.sz15,
      ...Fonts.font700,
      color: Colors.backgroundColor,
      letterSpacing: 0.5,
    },
  });

export default AllTransactionsContent;
