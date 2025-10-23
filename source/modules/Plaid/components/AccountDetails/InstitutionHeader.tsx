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
  onSync?: (e: any) => void;
  showSyncIndicator?: boolean;
  syncStatus?: 'idle' | 'syncing' | 'success' | 'error' | 'pending';
  syncDuration?: number;
  isSyncLoading?: boolean;
  isPolling?: boolean;
  importStatus?: any;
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
  onSync,
  showSyncIndicator = false,
  syncStatus = 'idle',
  syncDuration,
  isSyncLoading = false,
  isPolling = false,
  importStatus,
}) => {
  const {Colors} = useTheme();
  const {styles} = useBankAccountsStyles();
  const isActive = data?.status === 'active' || data?.status === 'connected';
  const requiresReconnection =
    data?.status === 'expired' || data?.status === 'error';
  const [, forceUpdate] = useState({});

  const handleSync = (e: any) => {
    e?.stopPropagation?.();
    onSync?.(e);
  };

  // Get last sync time from data or import status
  const getLastSyncTime = (): string | undefined => {
    return data?.lastSyncAt || importStatus?.completedAt;
  };


  useEffect(() => {
    const interval = setInterval(() => {
      forceUpdate({});
    }, 60000);

    return () => clearInterval(interval);
  }, []);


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
              (syncStatus === 'syncing' || syncStatus === 'success') ? (
                <SyncStatusIndicator
                  status={syncStatus}
                  lastSyncTime={getLastSyncTime()}
                  syncDuration={syncDuration}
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
