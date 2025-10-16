import {View, Text, TouchableOpacity} from 'react-native';
import React from 'react';
import useBankAccountsStyles from '../../styles/useBankAccountsStyles';
import {Transaction} from '../../types';
import {useTheme} from '../../../../hooks';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {ClockOutline, Alert} from '../../assets';
import {format, parseISO} from 'date-fns';

interface TransactionItemProps {
  item: Transaction;
  onPress?: (transaction: Transaction) => void;
  showDuplicateWarning?: boolean;
  duplicateSimilarity?: number;
  isLast?: boolean;
}

// Helper function to get category icon
const getCategoryIcon = (category: string | null): string => {
  if (!category) return 'cash';

  const categoryLower = category.toLowerCase();

  // Food & Dining
  if (
    categoryLower.includes('food') ||
    categoryLower.includes('restaurant') ||
    categoryLower.includes('dining') ||
    categoryLower.includes('groceries')
  ) {
    return 'food-fork-drink';
  }
  // Transportation
  if (
    categoryLower.includes('transport') ||
    categoryLower.includes('gas') ||
    categoryLower.includes('automotive')
  ) {
    return 'car';
  }
  // Shopping
  if (
    categoryLower.includes('shop') ||
    categoryLower.includes('retail') ||
    categoryLower.includes('general_merchandise')
  ) {
    return 'shopping';
  }
  // Entertainment
  if (
    categoryLower.includes('entertainment') ||
    categoryLower.includes('recreation')
  ) {
    return 'movie-open';
  }
  // Bills & Utilities
  if (categoryLower.includes('bill') || categoryLower.includes('utilities')) {
    return 'receipt';
  }
  // Transfer
  if (categoryLower.includes('transfer')) {
    return 'bank-transfer';
  }
  // Income
  if (categoryLower.includes('income') || categoryLower.includes('payroll')) {
    return 'cash-plus';
  }

  return 'cash';
};

// Helper function to get payment channel icon
const getPaymentChannelIcon = (channel: string): string => {
  switch (channel.toLowerCase()) {
    case 'online':
      return 'web';
    case 'in store':
      return 'store';
    default:
      return 'cash-multiple';
  }
};

// Helper function to format date
const formatTransactionDate = (dateString: string): string => {
  try {
    const date = parseISO(dateString);
    return format(date, 'MMM dd');
  } catch (error) {
    return dateString;
  }
};

// Helper function to format amount
const formatAmount = (amount: number, isExpense: boolean): string => {
  const formatted = Math.abs(amount).toFixed(2);
  return isExpense ? `-$${formatted}` : `+$${formatted}`;
};

const TransactionItem: React.FC<TransactionItemProps> = ({
  item,
  onPress,
  showDuplicateWarning = false,
  duplicateSimilarity = 0,
  isLast = false,
}) => {
  const {styles} = useBankAccountsStyles();
  const {Colors} = useTheme();

  const categoryIcon = getCategoryIcon(item.category);
  const paymentIcon = getPaymentChannelIcon(item.paymentChannel);
  const merchantName = item.merchantName || item.name;
  const displayCategory =
    item.personalFinanceCategory?.detailed || item.category || 'Other';

  return (
    <TouchableOpacity
      style={[
        styles.enhancedTransactionItem,
        isLast && styles.lastTransactionItem,
        showDuplicateWarning && styles.duplicateTransactionItem,
      ]}
      onPress={() => onPress?.(item)}
      activeOpacity={0.7}>
      {/* Left Section - Icon and Details */}
      <View style={styles.transactionIconContainer}>
        <View
          style={[
            styles.transactionIconCircle,
            {
              backgroundColor: item.isExpense
                ? 'rgba(255, 99, 71, 0.08)'
                : 'rgba(78, 210, 139, 0.08)',
            },
          ]}>
          <MaterialCommunityIcons
            name={categoryIcon}
            size={16}
            color={item.isExpense ? Colors.lightRed : Colors.green}
          />
        </View>
      </View>

      <View style={styles.enhancedTransactionDetails}>
        {/* Top Row - Merchant Name and Amount */}
        <View style={styles.transactionTopRow}>
          <View style={styles.transactionNameContainer}>
            <Text style={styles.enhancedMerchantName} numberOfLines={1}>
              {merchantName}
            </Text>

            {/* Status Badges - Minimalistic */}
            {(item.pending || showDuplicateWarning) && (
              <View style={styles.transactionBadgesRow}>
                {/* {item.pending && (
                  <View style={styles.pendingBadge}>
                    <ClockOutline size={8} color={Colors.orange} />
                    <Text style={styles.pendingBadgeText}>Pending</Text>
                  </View>
                )} */}

                {true && (
                  <View style={styles.duplicateBadge}>
                    <Alert size={8} color={Colors.orange} />
                    <Text style={styles.duplicateBadgeText}>Duplicate</Text>
                  </View>
                )}
              </View>
            )}
          </View>

          <Text
            style={[
              styles.enhancedTransactionAmount,
              {color: item.isExpense ? Colors.lightRed : Colors.green},
            ]}>
            {formatAmount(item.amount, item.isExpense)}
          </Text>
        </View>

        {/* Bottom Row - Minimal Metadata */}
        <View style={styles.transactionBottomRow}>
          <View style={styles.transactionMetaInfo}>
            <Text style={styles.transactionMetaText} numberOfLines={1}>
              {displayCategory.split('_').join(' ')}
            </Text>
          </View>

          <View style={styles.transactionMetaDivider} />

          <View style={styles.transactionMetaInfo}>
            <Text style={styles.transactionMetaText}>
              {formatTransactionDate(item.date)}
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default TransactionItem;
