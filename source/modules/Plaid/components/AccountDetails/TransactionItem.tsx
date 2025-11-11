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
// Enhanced with comprehensive category-to-icon mapping
const getCategoryIcon = (category: string | null): string => {
  if (!category) return 'category not available';

  const categoryLower = category?.toLowerCase() || 'other';

  // Income - Money related icons
  if (
    categoryLower.includes('income') ||
    categoryLower.includes('payroll') ||
    categoryLower.includes('salary') ||
    categoryLower.includes('deposit') ||
    categoryLower.includes('refund') ||
    categoryLower.includes('dividend') ||
    categoryLower.includes('reimbursement')
  ) {
    return 'cash-plus';
  }

  // Food & Dining - Food related icons
  if (
    categoryLower.includes('food') ||
    categoryLower.includes('drink') ||
    categoryLower.includes('restaurant') ||
    categoryLower.includes('dining') ||
    categoryLower.includes('groceries') ||
    categoryLower.includes('grocery') ||
    categoryLower.includes('cafe') ||
    categoryLower.includes('coffee') ||
    categoryLower.includes('bakery') ||
    categoryLower.includes('bar') ||
    categoryLower.includes('pub')
  ) {
    return 'food-fork-drink';
  }

  // Transportation - Car/Vehicle related icons
  if (
    categoryLower.includes('transport') ||
    categoryLower.includes('gas') ||
    categoryLower.includes('fuel') ||
    categoryLower.includes('automotive') ||
    categoryLower.includes('auto') ||
    categoryLower.includes('vehicle') ||
    categoryLower.includes('parking') ||
    categoryLower.includes('taxi') ||
    categoryLower.includes('uber') ||
    categoryLower.includes('lyft')
  ) {
    return 'car';
  }

  // Shopping - Shopping bag icon
  if (
    categoryLower.includes('shop') ||
    categoryLower.includes('retail') ||
    categoryLower.includes('general_merchandise') ||
    categoryLower.includes('merchandise') ||
    categoryLower.includes('store') ||
    categoryLower.includes('mall')
  ) {
    return 'shopping';
  }

  // Entertainment - Entertainment icons
  if (
    categoryLower.includes('entertainment') ||
    categoryLower.includes('recreation') ||
    categoryLower.includes('movie') ||
    categoryLower.includes('cinema') ||
    categoryLower.includes('theater') ||
    categoryLower.includes('game') ||
    categoryLower.includes('sport') ||
    categoryLower.includes('gym') ||
    categoryLower.includes('fitness')
  ) {
    return 'movie-open';
  }

  // Bills & Utilities - Receipt icon
  if (
    categoryLower.includes('bill') ||
    categoryLower.includes('utilities') ||
    categoryLower.includes('utility') ||
    categoryLower.includes('electric') ||
    categoryLower.includes('water') ||
    categoryLower.includes('internet') ||
    categoryLower.includes('phone') ||
    categoryLower.includes('insurance')
  ) {
    return 'receipt';
  }

  // Transfer - Bank transfer icon
  if (
    categoryLower.includes('transfer') ||
    categoryLower.includes('payment') ||
    categoryLower.includes('venmo') ||
    categoryLower.includes('paypal') ||
    categoryLower.includes('zelle')
  ) {
    return 'bank-transfer';
  }

  // Travel
  if (
    categoryLower.includes('travel') ||
    categoryLower.includes('hotel') ||
    categoryLower.includes('flight') ||
    categoryLower.includes('airline')
  ) {
    return 'airplane';
  }

  // Healthcare
  if (
    categoryLower.includes('health') ||
    categoryLower.includes('medical') ||
    categoryLower.includes('pharmacy') ||
    categoryLower.includes('doctor') ||
    categoryLower.includes('hospital')
  ) {
    return 'medical-bag';
  }

  // Default - Generic cash icon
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
  const displayCategory = String(
    item.personalFinanceCategory?.detailed || item.category || 'Other',
  );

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
                {item.pending && (
                  <View style={styles.pendingBadge}>
                    <ClockOutline size={8} color={Colors.orange} />
                    <Text style={styles.pendingBadgeText}>Pending</Text>
                  </View>
                )}

                {showDuplicateWarning && (
                  <View style={styles.duplicateBadge}>
                    <Alert size={8} color={Colors.orange} />
                    <Text style={styles.duplicateBadgeText}>
                      Duplicate {duplicateSimilarity}%
                    </Text>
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
