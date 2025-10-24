import React from 'react';
import {View, StyleSheet, Text} from 'react-native';
import {useTheme} from '../../../../hooks';
import {scale, verticalScale} from '../../../../theme/scale';
import {
  ThemeColors,
  ThemeFonts,
  ThemeLayout,
} from '../../../../theme/theme.type';
import TransactionTimeRangeFilter, {
  TimeRange,
} from './TransactionTimeRangeFilter';
import TransactionDuplicateAlert from './TransactionDuplicateAlert';
import TransactionAccountFilter from './TransactionAccountFilter';
import {InstitutionAccountWithBalance} from '../../types';

interface TransactionListHeaderProps {
  selectedRange: TimeRange;
  onRangeChange: (range: TimeRange) => void;
  duplicateCount: number;
  onReviewDuplicates: () => void;
  // Account filter props
  itemId?: string;
  accounts?: InstitutionAccountWithBalance[];
  selectedAccountId?: string | null;
  onAccountChange?: (accountId: string | null) => void;
  isLoadingAccounts?: boolean;
}

const TransactionListHeader: React.FC<TransactionListHeaderProps> = ({
  selectedRange,
  onRangeChange,
  duplicateCount,
  onReviewDuplicates,
  itemId,
  accounts,
  selectedAccountId,
  onAccountChange,
  isLoadingAccounts,
}) => {
  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  return (
    <View style={styles.headerContainer}>
      {/* Title and Account Filter */}
      <View style={styles.topRow}>
        {/* Time Range Filter */}
        <TransactionTimeRangeFilter
          selectedRange={selectedRange}
          onRangeChange={onRangeChange}
        />

        {itemId && accounts && onAccountChange && (
          <TransactionAccountFilter
            itemId={itemId}
            accounts={accounts}
            onAccountChange={onAccountChange}
            isLoadingAccounts={isLoadingAccounts}
            selectedAccountId={selectedAccountId || null}
          />
        )}
      </View>

      {/* Duplicate Alert */}
      {duplicateCount > 0 && (
        <TransactionDuplicateAlert
          duplicateCount={duplicateCount}
          onReview={onReviewDuplicates}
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
    headerContainer: {
      // backgroundColor: Colors.backgroundColor,
      // paddingHorizontal: scale(16),
      paddingVertical: verticalScale(16),
    },
    topRow: {
      ...Layout.row,
      ...Layout.justifyContentBetween,
      ...Layout.alignItemsCenter,
      marginBottom: verticalScale(12),
    },
    headerTitle: {
      ...Fonts.sz18,
      ...Fonts.font600,
      color: Colors.white,
    },
  });

export default TransactionListHeader;
