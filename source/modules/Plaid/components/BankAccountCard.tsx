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
 */

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import React, {useState, useEffect, useRef} from 'react';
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
import useReconnectBank from '../hooks/useReconnectBank';
import useAccountBalances from '../hooks/useAccountBalances';
import {useSyncData, useGetStatus} from '../hooks';
import SyncStatusIndicator from './SyncStatusIndicator';
import Icon from 'react-native-vector-icons/Feather';
import {Refresh, RefreshCw} from '../assets';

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
  const [syncStartTime, setSyncStartTime] = useState<number | null>(null);
  const [syncCompletedAt, setSyncCompletedAt] = useState<number | null>(null);
  const [lastSyncTimestamp, setLastSyncTimestamp] = useState<
    string | undefined
  >(lastSyncAt);
  const [, forceUpdate] = useState({});
  const statusCheckIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Hooks
  const {initiateReconnection, isReconnecting} = useReconnectBank();
  const {balances, getBalanceForAccount} = useAccountBalances();

  // Sync Data hooks (institution-specific)
  const {syncData, isSyncLoading, syncError} = useSyncData();
  const {
    importStatus,
    isPolling,
    startPolling,
    stopPolling,
    getSyncStatus: fetchSyncStatus,
  } = useGetStatus({
    itemId: itemId,
    autoStart: false,
    pollingInterval: 3000,
  });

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
    if (!itemId || !institutionName) return;

    console.log(`🏦 [${institutionName}] User initiated sync from card`);

    setShowSyncIndicator(true);
    setSyncStartTime(Date.now());

    // Trigger sync API for this specific institution
    const result = await syncData(itemId);

    if (result.success) {
      console.log(`🏦 [${institutionName}] Starting status polling...`);
      // Start polling for status updates
      startPolling();
    } else {
      console.error(`🏦 [${institutionName}] Sync failed:`, result.error);
      // Hide indicator on immediate failure
      setTimeout(() => setShowSyncIndicator(false), 2000);
    }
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

  // Calculate sync duration when completed
  const getSyncDuration = (): number | undefined => {
    if (
      syncStartTime &&
      importStatus?.status === 'completed' &&
      importStatus?.completedAt
    ) {
      const completedTime = new Date(importStatus.completedAt).getTime();
      return completedTime - syncStartTime;
    }
    return undefined;
  };

  // Determine sync status for indicator (institution-specific)
  const getSyncStatus = ():
    | 'idle'
    | 'syncing'
    | 'success'
    | 'error'
    | 'pending' => {
    if (syncError) return 'error';
    if (isSyncLoading || importStatus?.status === 'in-progress' || isPolling) {
      return 'syncing';
    }
    if (importStatus?.status === 'completed') return 'success';
    if (importStatus?.status === 'failed') return 'error';
    if (lastSyncAt) return 'success';
    return 'idle';
  };

  // Reset sync states when institution changes (itemId changes)
  // This ensures each card shows its own institution-specific state
  useEffect(() => {
    // Reset sync-related states for this institution
    setShowSyncIndicator(false);
    setSyncStartTime(null);
    setSyncCompletedAt(null);
    
    // Update lastSyncTimestamp from institution data
    if (lastSyncAt) {
      setLastSyncTimestamp(lastSyncAt);
    } else {
      setLastSyncTimestamp(undefined);
    }
  }, [itemId]); // Only reset when itemId changes, not lastSyncAt
  
  // Update lastSyncTimestamp when lastSyncAt changes (without resetting sync states)
  useEffect(() => {
    if (lastSyncAt) {
      setLastSyncTimestamp(lastSyncAt);
    }
  }, [lastSyncAt]);

  useEffect(() => {
    const checkInitialStatus = async () => {
      const currentItemId = itemId;

      if (!currentItemId || !fetchSyncStatus) {
        console.log(
          `🏦 [${institutionName}] Card: Skipping status check - no itemId`,
        );
        return;
      }

      console.log(
        `🏦 [${institutionName}] Card: Checking initial sync status for itemId: ${currentItemId}`,
      );
      const status = await fetchSyncStatus();

      if (!status) {
        console.log(
          `🏦 [${institutionName}] Card: No status returned from API`,
        );
        return;
      }

      console.log(`🏦 [${institutionName}] Card: Status check result:`, {
        status: status.status,
        completedAt: status.completedAt,
        itemId: currentItemId,
      });

      // If sync is in progress FOR THIS INSTITUTION ONLY
      if (status.status === 'in-progress') {
        console.log(
          `🏦 [${institutionName}] Card: Found ongoing sync for THIS institution`,
        );
        setShowSyncIndicator(true);
        startPolling();
      }
      // If recently completed (within last 5 minutes) FOR THIS INSTITUTION ONLY
      else if (status.status === 'completed' && status.completedAt) {
        const completedTime = new Date(status.completedAt).getTime();
        const now = Date.now();
        const fiveMinutes = 5 * 60 * 1000;
        const timeSinceCompletion = now - completedTime;

        console.log(
          `🏦 [${institutionName}] Card: Completed ${Math.floor(
            timeSinceCompletion / 1000,
          )}s ago`,
        );

        if (timeSinceCompletion < fiveMinutes && timeSinceCompletion >= 0) {
          console.log(
            `🏦 [${institutionName}] Card: Within 5-min window, showing Synced indicator`,
          );
          setLastSyncTimestamp(status.completedAt);
          setShowSyncIndicator(true);
          setSyncCompletedAt(completedTime);

          // Continue showing "Synced" for remaining time
          const remainingTime = fiveMinutes - timeSinceCompletion;
          setTimeout(() => {
            console.log(
              `🏦 [${institutionName}] Card: Cooldown ended, hiding indicator`,
            );
            setShowSyncIndicator(false);
            setSyncCompletedAt(null);
          }, remainingTime);
        } else {
          console.log(
            `🏦 [${institutionName}] Card: Outside 5-min window, not showing indicator`,
          );
        }
      } else {
        console.log(
          `🏦 [${institutionName}] Card: Status: ${status.status}, no action needed`,
        );
      }
    };

    checkInitialStatus();
  }, [itemId]); // Re-run if itemId changes

  // Force UI refresh every minute to update relative time displays
  useEffect(() => {
    const interval = setInterval(() => {
      forceUpdate({});
    }, 60000); // Update every minute
    
    return () => clearInterval(interval);
  }, []);

  const getLastSyncTime = (): string | undefined => {
    return lastSyncTimestamp || importStatus?.completedAt || lastSyncAt;
  };

  // Stop polling when completed or failed
  useEffect(() => {
    if (
      importStatus?.status === 'completed' ||
      importStatus?.status === 'failed'
    ) {
      stopPolling();

      if (importStatus.status === 'completed') {
        console.log(`🏦 [${institutionName}] ✅ Sync completed successfully!`);
        console.log(
          `   Processed: ${importStatus.processedTransactions}/${importStatus.totalTransactions} transactions`,
        );

        // Mark sync completion time
        setSyncCompletedAt(Date.now());

        // Immediately update last sync timestamp from API response
        if (importStatus.completedAt) {
          setLastSyncTimestamp(importStatus.completedAt);
          console.log(
            `🏦 [${institutionName}] Updated last sync time: ${importStatus.completedAt}`,
          );
        }

        // Keep showing "Synced" indicator for 5 minutes
        const fiveMinutes = 5 * 60 * 1000; // 300000ms
        const hideTimeout = setTimeout(() => {
          console.log(
            `🏦 [${institutionName}] 5 minutes elapsed, showing sync button`,
          );
          setShowSyncIndicator(false);
          setSyncStartTime(null);
          setSyncCompletedAt(null);
        }, fiveMinutes);

        // Periodically check status during the 5-minute window (every 30 seconds)
        statusCheckIntervalRef.current = setInterval(() => {
          console.log(
            `🏦 [${institutionName}] Periodic status check during cooldown`,
          );
          fetchSyncStatus();
        }, 30000); // Check every 30 seconds

        // Cleanup on completion
        return () => {
          clearTimeout(hideTimeout);
          if (statusCheckIntervalRef.current) {
            clearInterval(statusCheckIntervalRef.current);
            statusCheckIntervalRef.current = null;
          }
        };
      } else {
        setTimeout(() => {
          setShowSyncIndicator(false);
          setSyncStartTime(null);
        }, 2000);
      }
    }
  }, [
    importStatus?.status,
    stopPolling,
    institutionName,
    importStatus?.processedTransactions,
    importStatus?.totalTransactions,
    fetchSyncStatus,
  ]);

  useEffect(() => {
    const currentItemId = itemId;

    return () => {
      if (currentItemId) {
        stopPolling();
        if (statusCheckIntervalRef.current) {
          clearInterval(statusCheckIntervalRef.current);
          statusCheckIntervalRef.current = null;
        }
      }
    };
  }, [itemId, institutionName, stopPolling]);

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
            height: scale(85), // More space for reconnect button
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
              style={[
                styles.bankTypeText,
                isActive
                  ? {color: accountColor.iconColor, fontWeight: '600'}
                  : {color: Colors.lightRed, fontWeight: '600'},
              ]}>
              {primaryAccount.subtype}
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
                  (showSyncIndicator || isSyncLoading || isPolling) && {
                    marginRight: scale(10),
                  },
                ]}>
                {showSyncIndicator || isSyncLoading || isPolling ? (
                  <SyncStatusIndicator
                    size="small"
                    status={getSyncStatus()}
                    lastSyncTime={getLastSyncTime()}
                    syncDuration={getSyncDuration()}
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
                      disabled={!isActive}
                      activeOpacity={0.7}>
                      <RefreshCw size={16} color={Colors.primaryColor} />
                    </TouchableOpacity>
                    <View
                      style={{
                        justifyContent: 'center',
                        marginTop: verticalScale(5),
                      }}>
                      <Text style={[styles.accountNumberText]}>Last sync</Text>
                      <Text numberOfLines={1} style={[styles.amountText]}>
                        {getLastSyncTime()
                          ? getRelativeTime(getLastSyncTime()!)
                          : 'Never'}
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
