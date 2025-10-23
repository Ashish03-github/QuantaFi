/**
 * Enhanced BankAccountCard Component
 * Features: Balance display, color coding, sync button, reconnect button
 * Aligned with Plaid Integration Requirements 1.3, 1.4, 1.5
 *
 * SYNC FLOW (Institution-Specific):
 * --------------------------------
 * Same as InstitutionHeader - each card can independently sync its institution
 * 1. User clicks sync button on the card
 * 2. Triggers POST /plaid/sync-data with this card's itemId
 * 3. Polls GET /plaid/import-status/{itemId} every 3 seconds
 * 4. Shows "Syncing..." indicator during import
 * 5. Updates "Last Sync" time for THIS institution only
 * 6. After 5 minutes of completion, hides indicator and shows sync button
 * 7. During 5-minute cooldown, periodically checks status every 30 seconds
 *
 * NOTE: Syncing from the card or from InstitutionHeader uses the same APIs
 * and both will update the same institution's sync status independently.
 *
 * RECONNECTION FLOW (Plaid Update Mode):
 * --------------------------------------
 * When account status is 'disconnected' or 'error', a reconnect button appears:
 * 1. User clicks "Reconnect" button
 * 2. Triggers usePlaidReconnectController.initiateReconnection(itemId, institutionId, institutionName)
 * 3. Controller fetches reconnection link token: POST /plaid/reconnect-link-token
 * 4. Plaid Link SDK opens in update mode with the token
 * 5. User re-authenticates with their bank
 * 6. On success: Account status updates to 'active', accounts list refreshes
 * 7. Shows success feedback: "Connected" button with checkmark (3 seconds)
 * 8. Button states: "Reconnect" (default) → Loading spinner → "Connected" ✓
 */

import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import React from 'react';
import {useTheme} from '../../../hooks';
import {InstitutionConnection} from '../types';
import {moderateScale, scale, verticalScale} from '../../../theme/scale';
import useBankAccountsStyles from '../styles/useBankAccountsStyles';
import Bank from '../assets/Bank';
import {useNavigation} from '@react-navigation/native';
import {DrawerNavigation} from '../../../navigation';
import {
  getAccountColor,
  getAccountTypeLabel,
} from '../utils/accountColorCoding';
import useAccountBalances from '../hooks/useAccountBalances';
import Icon from 'react-native-vector-icons/Feather';

// getRelativeTime function removed - sync functionality moved to AccountDetailsScreen

interface BankAccountCardProps extends InstitutionConnection {
  // Removed reconnect props as they're now handled in AccountDetailsScreen
}

const BankAccountCard: React.FC<BankAccountCardProps> = ({
  itemId,
  institutionId,
  institutionName,
  accounts,
  lastSyncAt,
  status,
}) => {
  const {Colors} = useTheme();
  const {styles} = useBankAccountsStyles();
  const navigation = useNavigation<DrawerNavigation>();

  // Hooks
  const {balances, getBalanceForAccount} = useAccountBalances();

  // Status indicators - active, disconnected, error
  const isActive = status === 'active' || status === 'connected';

  // Requirement 1.3: Account classification and color coding
  // Color coding: Green (Checking), Blue (Savings), Red (Credit), Orange (Investment)
  const primaryAccount = accounts[0];
  const accountColor = primaryAccount
    ? getAccountColor(primaryAccount.type, primaryAccount.subtype)
    : {
        borderColor: Colors.grey,
        backgroundColor: Colors.backgroundColor,
        iconColor: Colors.grey,
        label: 'Account',
      };

  // Requirement 1.3: Show current balance for each account
  // Calculate total balance for this institution
  const totalBalance = accounts.reduce((sum, account) => {
    const balance = getBalanceForAccount(account.accountId);
    return sum + (balance?.current || 0);
  }, 0);

  // Get primary account type label for display
  const accountTypeLabel = primaryAccount
    ? getAccountTypeLabel(primaryAccount.type, primaryAccount.subtype)
    : 'Account';

  const data = {
    itemId,
    institutionId,
    institutionName,
    accounts,
    lastSyncAt,
    status,
  };

  // Debug: Log the data being passed to navigation
  console.log('🔍 BankAccountCard navigating with data:', {
    itemId,
    institutionName,
    institutionId,
    status,
    accountsCount: accounts?.length
  });

  // Sync functionality removed - now handled in AccountDetailsScreen

  // Sync and reconnect functionality removed - now handled in AccountDetailsScreen

  return (
    <TouchableOpacity
      onPress={() => {
        console.log('🚀 Navigating to AccountDetails with:', data);
        // Use navigate with reset to ensure screen re-mounts with new data
        navigation.navigate('AccountDetails', {data});
      }}
      activeOpacity={0.7}>
      <View
        style={[
          styles.bankContainer,
          {
            // borderLeftWidth: scale(5),
            // borderLeftColor: accountColor.borderColor,
            height: scale(75), // More space for reconnect button
          },
        ]}>
        {/* Icon Container with Status Indicator */}
        <View style={styles.bankIconContainer}>
          <View
            style={[
              styles.bankIcon,
              {
                backgroundColor:
                  accountColor.backgroundColor || Colors.backgroundColor,
              },
            ]}>
            <Bank size={28} />
            {/* Requirement 1.4: Status indicator overlays */}
            <View
              style={[
                localStyles.statusBadge,
                {backgroundColor: isActive ? Colors.green : Colors.lightRed},
              ]}>
              <Icon
                name={isActive ? 'check' : 'alert-circle'}
                size={8}
                color={Colors.white}
              />
            </View>
          </View>
        </View>

        {/* Bank Details */}
        <View style={styles.bankDetailsContainer}>
          {/* Institution Name */}
          <Text numberOfLines={1} style={styles.bankNameText}>
            {institutionName}
          </Text>

          {/* Requirement 1.3: Account type labels and count */}
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              // marginTop: verticalScale(2),
            }}>
            <Text
              numberOfLines={1}
              style={[styles.bankTypeText, {color: Colors.primaryColor}]}>
              {primaryAccount.subtype}
            </Text>
            <View style={localStyles.dotSeparator} />
            <Text style={[styles.bankTypeText, {color: Colors.textGrey}]}>
              {accounts.length} {accounts.length === 1 ? 'account' : 'accounts'}
            </Text>
          </View>
        </View>

        {/* Account Balance Display */}
        <View
          style={[
            styles.AccountAndAmountContainer,
            // {justifyContent: 'center', alignItems: 'flex-end'},
          ]}>
          <View
            style={{
              flex: 1,
              padding: moderateScale(14),
            }}>
            <Text
              numberOfLines={1}
              style={[
                styles.amountText,
                isActive ? {color: Colors.green} : {color: Colors.lightRed},
              ]}>
              {isActive ? 'Active' : 'Expired'}
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const localStyles = StyleSheet.create({
  statusBadge: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: scale(14),
    height: scale(14),
    borderRadius: scale(8),
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    // borderColor: '#1A1A1A', // Dark background color
  },
  dotSeparator: {
    width: scale(5),
    height: scale(5),
    borderRadius: scale(5),
    backgroundColor: '#666',
    marginHorizontal: scale(6),
  },
});

export default BankAccountCard;
