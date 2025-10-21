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

import {View, Text, TouchableOpacity} from 'react-native';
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

interface InstitutionHeaderProps {
  data?: InstitutionConnection;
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

const InstitutionHeader: React.FC<InstitutionHeaderProps> = ({data}) => {
  const {Colors} = useTheme();
  const {styles} = useBankAccountsStyles();
  const isActive = data?.status === 'active' || data?.status === 'connected';
  const [showSyncIndicator, setShowSyncIndicator] = useState(false);
  const [syncStartTime, setSyncStartTime] = useState<number | null>(null);
  const [syncCompletedAt, setSyncCompletedAt] = useState<number | null>(null);
  const [lastSyncTimestamp, setLastSyncTimestamp] = useState<string | undefined>(data?.lastSyncAt);
  const [, forceUpdate] = useState({});
  const statusCheckIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Sync Data hooks
  // Note: lastSyncTime from useSyncData is intentionally not used because it's shared
  // across all institutions. We use importStatus.completedAt instead for institution-specific data.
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

    console.log(`🏦 [${data.institutionName}] User initiated sync`);
    
    setShowSyncIndicator(true);
    setSyncStartTime(Date.now());

    // Trigger sync API for this specific institution
    const result = await syncData(data.itemId);

    if (result.success) {
      console.log(`🏦 [${data.institutionName}] Starting status polling...`);
      // Start polling for status updates
      startPolling();
    } else {
      console.error(`🏦 [${data.institutionName}] Sync failed:`, result.error);
      // Hide indicator on immediate failure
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
    // Only check institution's own lastSyncAt (not shared lastSyncTime)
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
        console.log(`🏦 [${data?.institutionName}] ✅ Sync completed successfully!`);
        console.log(`   Processed: ${importStatus.processedTransactions}/${importStatus.totalTransactions} transactions`);
        
        // Mark sync completion time
        setSyncCompletedAt(Date.now());
        
        // Immediately update last sync timestamp from API response
        if (importStatus.completedAt) {
          setLastSyncTimestamp(importStatus.completedAt);
          console.log(`🏦 [${data?.institutionName}] Updated last sync time: ${importStatus.completedAt}`);
        }
        
        // Keep showing "Synced" indicator for 5 minutes
        const fiveMinutes = 5 * 60 * 1000; // 300000ms
        const hideTimeout = setTimeout(() => {
          console.log(`🏦 [${data?.institutionName}] 5 minutes elapsed, showing sync button`);
          setShowSyncIndicator(false);
          setSyncStartTime(null);
          setSyncCompletedAt(null);
        }, fiveMinutes);
        
        // Periodically check status during the 5-minute window (every 30 seconds)
        statusCheckIntervalRef.current = setInterval(() => {
          console.log(`🏦 [${data?.institutionName}] Periodic status check during cooldown`);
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
        console.error(`🏦 [${data?.institutionName}] ❌ Sync failed`);
        
        // Hide on failure after 2 seconds
        setTimeout(() => {
          setShowSyncIndicator(false);
          setSyncStartTime(null);
        }, 2000);
      }
    }
  }, [importStatus?.status, stopPolling, data?.institutionName, importStatus?.processedTransactions, importStatus?.totalTransactions, fetchSyncStatus]);

  // Cleanup on unmount or itemId change
  useEffect(() => {
    const currentItemId = data?.itemId;
    
    return () => {
      if (currentItemId) {
        console.log(`🏦 [${data?.institutionName}] Component unmounting, cleaning up`);
        stopPolling();
        if (statusCheckIntervalRef.current) {
          clearInterval(statusCheckIntervalRef.current);
          statusCheckIntervalRef.current = null;
        }
      }
    };
  }, [data?.itemId, data?.institutionName, stopPolling]);

  // Reset sync states when institution changes (itemId changes)
  // This prevents showing stale sync status from previous institution
  useEffect(() => {
    // Reset all sync-related states when itemId changes
    setShowSyncIndicator(false);
    setSyncStartTime(null);
    setSyncCompletedAt(null);
    
    // Update lastSyncTimestamp from new institution data
    if (data?.lastSyncAt) {
      setLastSyncTimestamp(data.lastSyncAt);
    } else {
      setLastSyncTimestamp(undefined);
    }
  }, [data?.itemId]); // Only reset when itemId changes
  
  // Update lastSyncTimestamp when lastSyncAt changes (without resetting sync states)
  useEffect(() => {
    if (data?.lastSyncAt) {
      setLastSyncTimestamp(data.lastSyncAt);
    }
  }, [data?.lastSyncAt]);

  // Check sync status on mount to detect ongoing or recently completed syncs
  // ONLY for THIS institution's itemId
  useEffect(() => {
    const checkInitialStatus = async () => {
      const currentItemId = data?.itemId;
      
      if (!currentItemId || !fetchSyncStatus) {
        console.log(`🏦 [${data?.institutionName}] Skipping status check - no itemId`);
        return;
      }
      
      console.log(`🏦 [${data.institutionName}] Checking initial sync status for itemId: ${currentItemId}`);
      const status = await fetchSyncStatus();
      
      if (!status) {
        console.log(`🏦 [${data.institutionName}] No status returned from API`);
        return;
      }
      
      console.log(`🏦 [${data.institutionName}] Status check result:`, {
        status: status.status,
        completedAt: status.completedAt,
        itemId: currentItemId
      });
      
      // If sync is in progress FOR THIS INSTITUTION ONLY
      if (status.status === 'in-progress') {
        console.log(`🏦 [${data.institutionName}] Found ongoing sync for THIS institution`);
        setShowSyncIndicator(true);
        startPolling();
      }
      // If recently completed (within last 5 minutes) FOR THIS INSTITUTION ONLY
      else if (status.status === 'completed' && status.completedAt) {
        const completedTime = new Date(status.completedAt).getTime();
        const now = Date.now();
        const fiveMinutes = 5 * 60 * 1000;
        const timeSinceCompletion = now - completedTime;
        
        console.log(`🏦 [${data.institutionName}] Completed ${Math.floor(timeSinceCompletion / 1000)}s ago`);
        
        if (timeSinceCompletion < fiveMinutes && timeSinceCompletion >= 0) {
          console.log(`🏦 [${data.institutionName}] Within 5-min window, showing Synced indicator`);
          setLastSyncTimestamp(status.completedAt);
          setShowSyncIndicator(true);
          setSyncCompletedAt(completedTime);
          
          // Continue showing "Synced" for remaining time
          const remainingTime = fiveMinutes - timeSinceCompletion;
          setTimeout(() => {
            console.log(`🏦 [${data.institutionName}] Cooldown ended, hiding indicator`);
            setShowSyncIndicator(false);
            setSyncCompletedAt(null);
          }, remainingTime);
        } else {
          console.log(`🏦 [${data.institutionName}] Outside 5-min window, not showing indicator`);
        }
      } else {
        console.log(`🏦 [${data.institutionName}] Status: ${status.status}, no action needed`);
      }
    };
    
    checkInitialStatus();
  }, [data?.itemId]); // Re-run if itemId changes

  // Force UI refresh every minute to update relative time displays
  useEffect(() => {
    const interval = setInterval(() => {
      forceUpdate({});
    }, 60000); // Update every minute
    
    return () => clearInterval(interval);
  }, []);

  // Get the most recent sync time (institution-specific only)
  const getLastSyncTime = (): string | undefined => {
    // Priority:
    // 1. lastSyncTimestamp - locally tracked (updated from API immediately)
    // 2. importStatus.completedAt - from current sync operation (if completed)
    // 3. data.lastSyncAt - from institution data (persisted from backend)
    // NOTE: We do NOT use lastSyncTime from useSyncData because it's shared
    // across all institutions and would show same time for all banks
    
    const syncTime = lastSyncTimestamp || importStatus?.completedAt || data?.lastSyncAt;
    
    return syncTime;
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

            {(showSyncIndicator || isSyncLoading || isPolling) && (getSyncStatus() === 'syncing' || getSyncStatus() === 'success') ? (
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
            )}
          </View>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              // backgroundColor: 'red',
            }}>
            {/* Last Sync Time */}
            <Text style={styles.lastSyncText}>
              Last Synced:{' '}
              {getLastSyncTime() ? getRelativeTime(getLastSyncTime()!) : 'Never'}
            </Text>

            <Text
              style={[
                styles.institutionConnectionStatusText,
                styles.institutionStatusFlex,
                isActive
                  ? styles.accountDetailsActiveGreen
                  : styles.accountDetailsActiveRed,
              ]}>
              {'\u25CF'} {data?.status}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export default InstitutionHeader;
