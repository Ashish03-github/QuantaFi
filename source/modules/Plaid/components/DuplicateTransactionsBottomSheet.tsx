import React, {useEffect, useState, useMemo} from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import BottomSheet from '../../../components/common/BottomSheet';
import {useTheme} from '../../../hooks';
import {scale, verticalScale} from '../../../theme/scale';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../../theme/theme.type';
import {DuplicateMatch} from '../utils/duplicateDetection';
import TransactionItem from './AccountDetails/TransactionItem';
import {
  useGetDuplicateTransactions,
  useHandleDuplicateTransaction,
} from '../hooks';
import {useGetBankTransactions} from '../hooks';
import {format, parseISO, isToday, isYesterday} from 'date-fns';
import useBankAccountsStyles from '../styles/useBankAccountsStyles';

interface DuplicateTransactionsBottomSheetProps {
  visible: boolean;
  onClose: () => void;
  onRefresh?: () => void;
}

const DuplicateTransactionsBottomSheet: React.FC<
  DuplicateTransactionsBottomSheetProps
> = ({visible, onClose, onRefresh}) => {
  const {Colors, Fonts, Layout} = useTheme();
  const {styles: bankStyles} = useBankAccountsStyles();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  const {
    duplicateTransactions,
    isFetchingDuplicates,
    fetchDuplicateTransactions,
  } = useGetDuplicateTransactions();

  const {acceptDuplicate, removeDuplicate, isProcessing} =
    useHandleDuplicateTransaction();

  const {fetchTransactions} = useGetBankTransactions();

  const [processingIds, setProcessingIds] = useState<Set<string>>(new Set());
  const hasFetchedRef = React.useRef(false);

  useEffect(() => {
    if (visible && !hasFetchedRef.current) {
      hasFetchedRef.current = true;
      fetchDuplicateTransactions();
    } else if (!visible) {
      // Reset the ref when sheet closes so it can fetch again when reopened
      hasFetchedRef.current = false;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible]);

  const handleAcceptDuplicate = async (
    duplicate: DuplicateMatch,
    keepTransactionId: string,
  ) => {
    const pairId = `${duplicate.transaction1.transactionId}-${duplicate.transaction2.transactionId}`;
    setProcessingIds(prev => new Set(prev).add(pairId));

    try {
      const result = await acceptDuplicate({
        transactionId: keepTransactionId,
        duplicateTransactionId:
          keepTransactionId === duplicate.transaction1.transactionId
            ? duplicate.transaction2.transactionId
            : duplicate.transaction1.transactionId,
      });

      if (result.success) {
        // Refresh duplicate transactions list
        await fetchDuplicateTransactions();
        // Refresh all transactions
        await fetchTransactions();
        // Call parent refresh if provided
        onRefresh?.();
      }
    } finally {
      setProcessingIds(prev => {
        const next = new Set(prev);
        next.delete(pairId);
        return next;
      });
    }
  };

  const handleRemoveDuplicate = async (duplicate: DuplicateMatch) => {
    const pairId = `${duplicate.transaction1.transactionId}-${duplicate.transaction2.transactionId}`;
    setProcessingIds(prev => new Set(prev).add(pairId));

    try {
      // Remove the first transaction (you can modify this logic)
      const result = await removeDuplicate({
        transactionId: duplicate.transaction1.transactionId,
      });

      if (result.success) {
        // Refresh duplicate transactions list
        await fetchDuplicateTransactions();
        // Refresh all transactions
        await fetchTransactions();
        // Call parent refresh if provided
        onRefresh?.();
      }
    } finally {
      setProcessingIds(prev => {
        const next = new Set(prev);
        next.delete(pairId);
        return next;
      });
    }
  };

  const isProcessingPair = (duplicate: DuplicateMatch) => {
    const pairId = `${duplicate.transaction1.transactionId}-${duplicate.transaction2.transactionId}`;
    return processingIds.has(pairId);
  };

  // Group duplicates by date (using the first transaction's date)
  const groupedDuplicates = useMemo(() => {
    const dateMap = new Map<string, DuplicateMatch[]>();

    duplicateTransactions.forEach(duplicate => {
      try {
        const date = parseISO(duplicate.transaction1.date);
        const dateKey = format(date, 'yyyy-MM-dd');

        if (!dateMap.has(dateKey)) {
          dateMap.set(dateKey, []);
        }
        dateMap.get(dateKey)!.push(duplicate);
      } catch (error) {
        console.error('Error parsing transaction date:', error);
      }
    });

    // Convert map to array and sort by date (newest first)
    const groups = Array.from(dateMap.entries())
      .sort((a, b) => new Date(b[0]).getTime() - new Date(a[0]).getTime())
      .map(([dateKey, data]) => {
        const date = parseISO(dateKey);
        let title: string;

        // Special formatting for today and yesterday
        if (isToday(date)) {
          title = 'Today';
        } else if (isYesterday(date)) {
          title = 'Yesterday';
        } else {
          title = format(date, 'EEEE, MMMM dd');
        }

        return {
          title,
          data,
          date,
        };
      });

    return groups;
  }, [duplicateTransactions]);

  const renderDuplicatePair = (duplicate: DuplicateMatch, isLast: boolean) => {
    const isProcessing = isProcessingPair(duplicate);

    return (
      <View style={styles.duplicatePairContainer}>
        {/* Transaction 1 - Using TransactionItem exactly as it is */}
        <TransactionItem
          item={duplicate.transaction1}
          showDuplicateWarning={true}
          duplicateSimilarity={duplicate.similarityScore}
          isLast={false}
        />

        {/* Transaction 2 - Using TransactionItem exactly as it is */}
        <TransactionItem
          item={duplicate.transaction2}
          showDuplicateWarning={true}
          duplicateSimilarity={duplicate.similarityScore}
          isLast={isLast}
        />

        {/* Action Options - Simple pressable text */}
        <View style={styles.actionOptionsContainer}>
          <TouchableOpacity
            onPress={() =>
              handleAcceptDuplicate(
                duplicate,
                duplicate.transaction1.transactionId,
              )
            }
            disabled={isProcessing}
            activeOpacity={0.7}
            style={styles.actionOption}>
            <Text style={styles.actionOptionText}>Keep Transaction 1</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() =>
              handleAcceptDuplicate(
                duplicate,
                duplicate.transaction2.transactionId,
              )
            }
            disabled={isProcessing}
            activeOpacity={0.7}
            style={styles.actionOption}>
            <Text style={styles.actionOptionText}>Keep Transaction 2</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => handleRemoveDuplicate(duplicate)}
            disabled={isProcessing}
            activeOpacity={0.7}
            style={styles.actionOption}>
            <Text style={[styles.actionOptionText, styles.removeOptionText]}>
              Remove Both
            </Text>
          </TouchableOpacity>
        </View>

        {isProcessing && (
          <View style={styles.processingOverlay}>
            <ActivityIndicator size="small" color={Colors.primaryColor} />
            <Text style={styles.processingText}>Processing...</Text>
          </View>
        )}
      </View>
    );
  };

  const renderGroup = ({
    item: group,
  }: {
    item: {title: string; data: DuplicateMatch[]; date: Date};
  }) => {
    return (
      <View style={bankStyles.transactionGroup}>
        {/* Date Header */}
        <View style={bankStyles.transactionDateHeader}>
          <Text style={bankStyles.transactionDateText}>{group.title}</Text>
          <View style={bankStyles.transactionDateBadge}>
            <Text style={bankStyles.transactionDateBadgeText}>
              {group.data.length}
            </Text>
          </View>
        </View>

        {/* Duplicate Pairs */}
        {group.data.map((duplicate, index) =>
          renderDuplicatePair(duplicate, index === group.data.length - 1),
        )}
      </View>
    );
  };

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Text style={styles.emptyStateTitle}>No Duplicate Transactions</Text>
      <Text style={styles.emptyStateMessage}>
        All transactions have been reviewed. No duplicates found.
      </Text>
    </View>
  );

  const renderLoadingState = () => (
    <View style={styles.loadingState}>
      <ActivityIndicator size="large" color={Colors.primaryColor} />
      <Text style={styles.loadingText}>Loading duplicate transactions...</Text>
    </View>
  );

  return (
    <BottomSheet
      open={visible}
      title="Review Duplicate Transactions"
      height={verticalScale(600)}
      onClose={onClose}>
      {isFetchingDuplicates ? (
        renderLoadingState()
      ) : groupedDuplicates.length === 0 ? (
        renderEmptyState()
      ) : (
        <FlatList
          data={groupedDuplicates}
          renderItem={renderGroup}
          keyExtractor={(item, index) => `group-${index}`}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}
    </BottomSheet>
  );
};

const stylesFn = (
  Colors: ThemeColors,
  Fonts: ThemeFonts,
  Layout: ThemeLayout,
) =>
  StyleSheet.create({
    listContent: {
      // paddingHorizontal: scale(16),
      paddingBottom: verticalScale(20),
    },
    duplicatePairContainer: {
      marginBottom: verticalScale(12),
      position: 'relative',
      // borderBottomWidth: 1,
      // borderBottomColor: 'white',
    },
    actionOptionsContainer: {
      ...Layout.row,
      ...Layout.justifyContentBetween,
      ...Layout.alignItemsCenter,
      marginTop: verticalScale(10),
      // backgroundColor: 'red',
      // marginHorizontal: scale(16),
    },
    actionOption: {
      flex: 1,
      ...Layout.justifyContentCenter,
      ...Layout.alignItemsEnd,
    },
    actionOptionText: {
      ...Fonts.sz11,
      ...Fonts.font400,
      color: Colors.primaryColor,
    },
    removeOptionText: {
      color: Colors.lightRed,
    },
    processingOverlay: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      borderRadius: scale(12),
      ...Layout.center,
    },
    processingText: {
      ...Fonts.sz13,
      ...Fonts.font500,
      color: Colors.white,
      marginTop: verticalScale(8),
    },
    emptyState: {
      ...Layout.center,
      paddingVertical: verticalScale(40),
      paddingHorizontal: scale(20),
    },
    emptyStateTitle: {
      ...Fonts.sz18,
      ...Fonts.font700,
      color: Colors.white,
      marginBottom: verticalScale(8),
    },
    emptyStateMessage: {
      ...Fonts.sz14,
      ...Fonts.font400,
      color: Colors.textGrey,
      textAlign: 'center',
    },
    loadingState: {
      ...Layout.center,
      paddingVertical: verticalScale(40),
    },
    loadingText: {
      ...Fonts.sz14,
      ...Fonts.font400,
      color: Colors.textGrey,
      marginTop: verticalScale(12),
    },
  });

export default DuplicateTransactionsBottomSheet;
