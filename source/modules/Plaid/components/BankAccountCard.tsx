/**
 * Enhanced BankAccountCard Component
 * Features: Balance display, color coding, sync button, reconnect button
 * Aligned with Plaid Integration Requirements 1.3, 1.4, 1.5
 */

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import React, {useState, useEffect} from 'react';
import Icon from 'react-native-vector-icons/Feather';
import {useTheme} from '../../../hooks';
import {InstitutionConnection} from '../types';
import {moderateScale, scale, verticalScale} from '../../../theme/scale';
import useBankAccountsStyles from '../styles/useBankAccountsStyles';
import Bank from '../assets/Bank';
import {formatDate} from '../../Bills/components';
import {useNavigation} from '@react-navigation/native';
import {DrawerNavigation} from '../../../navigation';
import {
  getAccountColor,
  getAccountTypeLabel,
} from '../utils/accountColorCoding';
import useManualSync from '../hooks/useManualSync';
import useReconnectBank from '../hooks/useReconnectBank';
import useAccountBalances from '../hooks/useAccountBalances';
import SyncStatusIndicator from './SyncStatusIndicator';

/**
 * Format timestamp to relative time (e.g., "2 hours ago", "3 days ago")
 * Requirement 1.4: Timestamp format: "Last synced 2 hours ago"
 */
const getRelativeTime = (dateString: string): string => {
  try {
    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (diffInSeconds < 60) {
      return 'Just now';
    }

    const diffInMinutes = Math.floor(diffInSeconds / 60);
    if (diffInMinutes < 60) {
      return `${diffInMinutes} ${
        diffInMinutes === 1 ? 'minute' : 'minutes'
      } ago`;
    }

    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) {
      return `${diffInHours} ${diffInHours === 1 ? 'hour' : 'hours'} ago`;
    }

    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 30) {
      return `${diffInDays} ${diffInDays === 1 ? 'day' : 'days'} ago`;
    }

    const diffInMonths = Math.floor(diffInDays / 30);
    if (diffInMonths < 12) {
      return `${diffInMonths} ${diffInMonths === 1 ? 'month' : 'months'} ago`;
    }

    return formatDate(dateString); // Fall back to formatted date for very old dates
  } catch (error) {
    return 'Unknown';
  }
};

const BankAccountCard: React.FC<InstitutionConnection> = ({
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
  const [showSyncIndicator, setShowSyncIndicator] = useState(false);

  // Hooks
  const {syncAccount, isSyncing, syncStatus, syncDuration} = useManualSync();
  const {initiateReconnection, isReconnecting} = useReconnectBank();
  const {balances, getBalanceForAccount} = useAccountBalances();

  // Requirement 1.4: Status indicators - active, disconnected, error
  const isActive = status === 'active' || status === 'connected';
  const requiresReconnection = status === 'disconnected' || status === 'error';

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

  const handleSync = async (e: any) => {
    e.stopPropagation();
    setShowSyncIndicator(true);
    await syncAccount(itemId);
    setTimeout(() => setShowSyncIndicator(false), 3000);
  };

  const handleReconnect = async (e: any) => {
    e.stopPropagation();
    await initiateReconnection(itemId, institutionId);
  };

  const formatCurrency = (amount: number) => {
    return `$${Math.abs(amount).toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  return (
    <TouchableOpacity
      onPress={() => navigation.navigate('AccountDetails', {data})}
      activeOpacity={0.7}>
      <View
        style={[
          styles.bankContainer,
          {
            // borderLeftWidth: scale(5),
            // borderLeftColor: accountColor.borderColor,
            height: requiresReconnection ? scale(90) : scale(85), // More space for reconnect button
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
            <Bank
              size={28}
              // iconName={
              //   requiresReconnection
              //     ? 'bank-remove'
              //     : isActive
              //     ? 'bank-check'
              //     : 'bank'
              // }
              // color={
              //   requiresReconnection
              //     ? Colors.lightRed
              //     : isActive
              //     ? accountColor.iconColor
              //     : Colors.textGrey
              // }
            />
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
              marginTop: verticalScale(2),
            }}>
            <Text
              numberOfLines={1}
              style={[
                styles.bankTypeText,
                isActive
                  ? {color: accountColor.iconColor, fontWeight: '600'}
                  : {color: Colors.lightRed, fontWeight: '600'},
              ]}>
              {isActive ? 'Connected' : 'Disconnected'}
            </Text>
            <View style={localStyles.dotSeparator} />
            <Text style={[styles.bankTypeText, {color: Colors.textGrey}]}>
              {accounts.length} {accounts.length === 1 ? 'account' : 'accounts'}
            </Text>
          </View>

          {/* Requirement 1.3: Balance display with color coding */}
          {/* {totalBalance > 0 && (
            <Text
              style={[
                styles.balanceText,
                {
                  color: accountColor.iconColor,
                  marginTop: verticalScale(4),
                  fontWeight: '700',
                },
              ]}>
              {formatCurrency(totalBalance)}
            </Text>
          )} */}

          {/* Connection Status with Icon */}
          {/* {!requiresReconnection && (
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginTop: verticalScale(3),
              }}>
              <Icon
                name={isActive ? 'check-circle' : 'alert-circle-outline'}
                size={12}
                color={isActive ? Colors.green : Colors.textGrey}
              />
              <Text
                style={[
                  styles.bankTypeText,
                  {
                    marginLeft: scale(4),
                    fontSize: 11,
                    color: isActive ? Colors.green : Colors.textGrey,
                  },
                ]}>
                {isActive ? 'Connected' : status}
              </Text>
            </View>
          )} */}
        </View>

        {/* Action Buttons & Status */}
        <View
          style={[
            styles.AccountAndAmountContainer,
            {justifyContent: 'center', alignItems: 'flex-end'},
          ]}>
          {/* Requirement 1.5: Prominent "Reconnect" button when connection expires */}
          {requiresReconnection ? (
            <TouchableOpacity
              style={[
                styles.reconnectButton,
                {
                  backgroundColor: Colors.lightRed,
                  paddingVertical: verticalScale(6),
                  paddingHorizontal: scale(10),
                  // elevation: 3,
                  // shadowColor: Colors.darkOrange,
                  // shadowOffset: {width: 0, height: 2},
                  // shadowOpacity: 0.3,
                  // shadowRadius: 4,
                  marginRight: moderateScale(10),
                },
              ]}
              onPress={handleReconnect}
              disabled={isReconnecting}
              activeOpacity={0.7}>
              {isReconnecting ? (
                <ActivityIndicator size="small" color={Colors.white} />
              ) : (
                <>
                  {/* <Icon name="link-variant" size={18} color={Colors.black} /> */}
                  <Text style={[styles.reconnectButtonText, {fontSize: 10}]}>
                    Reconnect
                  </Text>
                </>
              )}
            </TouchableOpacity>
          ) : (
            <>
              {/* Requirement 1.4: Display "Last Sync" timestamp with manual sync trigger */}

              <View
                style={[
                  (showSyncIndicator || isSyncing) && {marginRight: scale(10)},
                ]}>
                {showSyncIndicator || isSyncing ? (
                  <SyncStatusIndicator
                    size="small"
                    status={syncStatus}
                    lastSyncTime={lastSyncAt}
                    syncDuration={syncDuration}
                  />
                ) : (
                  <View
                    style={{
                      flex: 1,
                      justifyContent: 'center',
                      alignItems: 'flex-end',
                      paddingRight: moderateScale(16),
                      // backgroundColor:"red"
                    }}>
                    <TouchableOpacity
                      style={[styles.syncIconButton]}
                      onPress={handleSync}
                      activeOpacity={0.7}>
                      <Icon
                        size={16}
                        name="refresh-cw"
                        color={Colors.primaryColor}
                      />
                    </TouchableOpacity>
                    <View
                      style={{
                        // flexDirection: 'row',
                        // backgroundColor: 'red',
                        justifyContent: 'center',
                        // alignItems: 'flex-end',
                        marginTop: verticalScale(5),
                      }}>
                      <Text style={[styles.accountNumberText, {fontSize: 10}]}>
                        Last sync
                      </Text>
                      <Text
                        numberOfLines={1}
                        style={[
                          styles.amountText,
                          {fontSize: 12, fontWeight: '600'},
                        ]}>
                        {getRelativeTime(lastSyncAt)}
                      </Text>
                    </View>
                  </View>
                )}
              </View>
            </>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};

// Local styles for enhanced UI elements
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
