/**
 * InstitutionHeader Component
 *
 * Displays institution details with sync functionality
 *
 * SYNC FLOW (Institution-Specific):
 * --------------------------------
 * 1. User clicks sync button (RefreshCw icon)
 * 2. handleSync() triggers useSyncData for THIS itemId only
 * 3. API Call 1: POST /plaid/sync-data with {itemId}
 * 4. On success, starts polling via useGetStatus
 * 5. API Call 2: GET /plaid/import-status/{itemId} (every 3 seconds)
 * 6. Shows "Syncing..." indicator during import (in-progress)
 * 7. When status becomes "completed" or "failed":
 *    - Stops polling automatically
 *    - Updates "Last Synced" from importStatus.completedAt (THIS institution only)
 *    - Shows completion status for 3 seconds
 * 8. After 5 minutes, indicator hides and sync button reappears
 * 9. During 5-minute cooldown, periodically checks status every 30 seconds
 *
 * IMPORTANT: Each institution is synced independently
 * - Bank of America sync ≠ Chase Bank sync
 * - Each itemId has its own polling lifecycle
 * - Status updates are scoped to the specific itemId
 *
 * LAST SYNC TIME (Institution-Specific):
 * --------------------------------------
 * - During sync: Uses importStatus.completedAt from API
 * - After sync: Falls back to data.lastSyncAt (from institution data)
 * - DOES NOT use shared lastSyncTime to avoid cross-contamination
 * - Each institution shows its own last sync time independently
 */

import {View, Text, TouchableOpacity, ActivityIndicator} from 'react-native';
import React, {useState, useEffect, useRef} from 'react';
import {InstitutionConnection} from '../../types';
import useBankAccountsStyles from '../../styles/useBankAccountsStyles';
import Bank from '../../assets/Bank';
import {RefreshCw} from '../../assets';
import {useTheme} from '../../../../hooks';
import {scale} from '../../../../theme/scale';
import SyncStatusIndicator from '../SyncStatusIndicator';
import {useManualSync, useSyncData, useGetStatus} from '../../hooks';
import {formatDate} from '../../../Bills/components';
import Icon from 'react-native-vector-icons/Feather';

interface InstitutionHeaderProps {
  data?: InstitutionConnection;
  handleReconnect?: (
    itemId: string,
    institutionId: string,
    institutionName: string,
  ) => Promise<void>;
  isReconnecting?: boolean;
  isReconnectionSuccess?: boolean;
}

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

const InstitutionHeader: React.FC<InstitutionHeaderProps> = ({
  data,
  handleReconnect,
  isReconnecting = false,
  isReconnectionSuccess = false,
}) => {
  const {Colors} = useTheme();
  const {styles} = useBankAccountsStyles();
  const isActive = data?.status === 'active' || data?.status === 'connected';
  const requiresReconnection =
    data?.status === 'expired' || data?.status === 'error';
  const [showSyncIndicator, setShowSyncIndicator] = useState(false);
  const [syncStartTime, setSyncStartTime] = useState<number | null>(null);
  const [syncCompletedAt, setSyncCompletedAt] = useState<number | null>(null);
  const [lastSyncTimestamp, setLastSyncTimestamp] = useState<
    string | undefined
  >(data?.lastSyncAt);
  const [, forceUpdate] = useState({});
  const statusCheckIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const {syncData, isSyncLoading, syncError} = useSyncData();
  const {
    importStatus,
    isPolling,
    startPolling,
    stopPolling,
    getSyncStatus: fetchSyncStatus,
  } = useGetStatus({
    itemId: data?.itemId,
    autoStart: false,
    pollingInterval: 3000,
  });

  const handleSync = async (e: any) => {
    e?.stopPropagation?.();
    if (!data?.itemId || !data?.institutionName) return;
    setShowSyncIndicator(true);
    setSyncStartTime(Date.now());
    const result = await syncData(data.itemId);

    if (result.success) {
      startPolling();
    } else {
      setTimeout(() => setShowSyncIndicator(false), 2000);
    }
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
    if (data?.lastSyncAt) return 'success';
    return 'idle';
  };

  // Stop polling when completed or failed
  useEffect(() => {
    if (
      importStatus?.status === 'completed' ||
      importStatus?.status === 'failed'
    ) {
      stopPolling();

      if (importStatus.status === 'completed') {
        setSyncCompletedAt(Date.now());

        // Immediately update last sync timestamp from API response
        if (importStatus.completedAt) {
          setLastSyncTimestamp(importStatus.completedAt);
        }

        const fiveMinutes = 5 * 60 * 1000;
        const hideTimeout = setTimeout(() => {
          setShowSyncIndicator(false);
          setSyncStartTime(null);
          setSyncCompletedAt(null);
        }, fiveMinutes);

        statusCheckIntervalRef.current = setInterval(() => {
          fetchSyncStatus();
        }, 30000);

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
    data?.institutionName,
    importStatus?.processedTransactions,
    importStatus?.totalTransactions,
    fetchSyncStatus,
  ]);

  useEffect(() => {
    const currentItemId = data?.itemId;

    return () => {
      if (currentItemId) {
        stopPolling();
        if (statusCheckIntervalRef.current) {
          clearInterval(statusCheckIntervalRef.current);
          statusCheckIntervalRef.current = null;
        }
      }
    };
  }, [data?.itemId, data?.institutionName, stopPolling]);

  useEffect(() => {
    setShowSyncIndicator(false);
    setSyncStartTime(null);
    setSyncCompletedAt(null);

    if (data?.lastSyncAt) {
      setLastSyncTimestamp(data.lastSyncAt);
    } else {
      setLastSyncTimestamp(undefined);
    }
  }, [data?.itemId]);

  useEffect(() => {
    if (data?.lastSyncAt) {
      setLastSyncTimestamp(data.lastSyncAt);
    }
  }, [data?.lastSyncAt]);

  useEffect(() => {
    const checkInitialStatus = async () => {
      const currentItemId = data?.itemId;

      if (!currentItemId || !fetchSyncStatus) {
        return;
      }
      const status = await fetchSyncStatus();

      if (!status) {
        return;
      }

      // If sync is in progress FOR THIS INSTITUTION ONLY
      if (status.status === 'in-progress') {
        setShowSyncIndicator(true);
        startPolling();
      }
      // If recently completed (within last 5 minutes) FOR THIS INSTITUTION ONLY
      else if (status.status === 'completed' && status.completedAt) {
        const completedTime = new Date(status.completedAt).getTime();
        const now = Date.now();
        const fiveMinutes = 5 * 60 * 1000;
        const timeSinceCompletion = now - completedTime;

        if (timeSinceCompletion < fiveMinutes && timeSinceCompletion >= 0) {
          setLastSyncTimestamp(status.completedAt);
          setShowSyncIndicator(true);
          setSyncCompletedAt(completedTime);

          // Continue showing "Synced" for remaining time
          const remainingTime = fiveMinutes - timeSinceCompletion;
          setTimeout(() => {
            setShowSyncIndicator(false);
            setSyncCompletedAt(null);
          }, remainingTime);
        } else {
          // console.log(
          //   `🏦 [${data.institutionName}] Outside 5-min window, not showing indicator`,
          // );
        }
      } else {
        // console.log(
        //   `🏦 [${data.institutionName}] Status: ${status.status}, no action needed`,
        // );
      }
    };

    checkInitialStatus();
  }, [data?.itemId]);

  useEffect(() => {
    const interval = setInterval(() => {
      forceUpdate({});
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  const getLastSyncTime = (): string | undefined => {
    const syncTime =
      lastSyncTimestamp || importStatus?.completedAt || data?.lastSyncAt;

    return syncTime;
  };

  const startReconnectionProcess = async () => {
    try {
      if (
        handleReconnect &&
        data?.itemId &&
        data?.institutionId &&
        data?.institutionName
      ) {
        await handleReconnect(
          data.itemId,
          data.institutionId,
          data.institutionName,
        );
      }
    } catch (error) {
      console.error(`❌ [${data?.institutionName}] Reconnection error:`, error);
    }
  };

  return (
    <View style={styles.institutionContainer}>
      <View style={styles.institutionDetailsContainer}>
        <View style={styles.bankIconContainer}>
          <View style={styles.bankIcon}>
            <Bank
              size={25}
              iconName={isActive ? 'bank-check' : 'bank-remove'}
              color={isActive ? Colors.green : Colors.lightRed}
            />
          </View>
        </View>
        <View style={styles.institutionNameContainer}>
          <View style={styles.institutionStatusContainer}>
            <Text
              numberOfLines={1}
              ellipsizeMode="tail"
              style={[styles.institutionNameText, styles.institutionNameFlex]}>
              {data?.institutionName}
            </Text>

            {/* Last Sync Time - Only show when connected */}
            {true && (
              <Text style={styles.lastSyncText}>
                Last Synced:{' '}
                {getLastSyncTime()
                  ? getRelativeTime(getLastSyncTime()!)
                  : 'Never'}
              </Text>
            )}
          </View>
          <View
            style={{
              flex: 0.3,
              // flexDirection: 'row',
              justifyContent: 'center',
              alignItems: 'flex-end',
              // backgroundColor: 'red',
            }}>
            {requiresReconnection ? (
              <TouchableOpacity
                style={[
                  styles.reconnectButton,
                  {
                    backgroundColor: isReconnectionSuccess
                      ? Colors.green
                      : Colors.lightRed,
                    paddingHorizontal: scale(12),
                    paddingVertical: scale(6),
                    borderRadius: scale(16),
                    flexDirection: 'row',
                    alignItems: 'center',
                  },
                ]}
                onPress={startReconnectionProcess}
                disabled={isReconnecting || isReconnectionSuccess}
                activeOpacity={0.7}>
                {isReconnecting ? (
                  <ActivityIndicator size="small" color={Colors.white} />
                ) : isReconnectionSuccess ? (
                  <View style={{flexDirection: 'row', alignItems: 'center'}}>
                    <Icon name="check" size={14} color={Colors.white} />
                    <Text
                      style={[
                        styles.reconnectButtonText,
                        {
                          fontSize: 12,
                          marginLeft: scale(4),
                          color: Colors.white,
                        },
                      ]}>
                      Connected
                    </Text>
                  </View>
                ) : (
                  <Text style={[styles.reconnectButtonText]}>Reconnect</Text>
                )}
              </TouchableOpacity>
            ) : isActive ? (
              (showSyncIndicator || isSyncLoading || isPolling) &&
              (getSyncStatus() === 'syncing' ||
                getSyncStatus() === 'success') ? (
                <SyncStatusIndicator
                  status={getSyncStatus()}
                  lastSyncTime={getLastSyncTime()}
                  syncDuration={getSyncDuration()}
                  size="small"
                />
              ) : (
                <TouchableOpacity
                  style={[styles.syncIconButton]}
                  onPress={handleSync}
                  disabled={!isActive}
                  activeOpacity={0.7}>
                  <RefreshCw size={16} color={Colors.primaryColor} />
                </TouchableOpacity>
              )
            ) : null}

            {/* Connection Status - Only show when connected */}
            {isActive && (
              <Text
                style={[
                  styles.institutionConnectionStatusText,
                  styles.institutionStatusFlex,
                  styles.accountDetailsActiveGreen,
                ]}>
                {'\u25CF'} {data?.status}
              </Text>
            )}
          </View>
        </View>
      </View>
    </View>
  );
};

export default InstitutionHeader;
