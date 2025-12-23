/**
 * useRealtimeSync Hook - UI Only (No API calls)
 * Real-time sync status UI state management
 */

import {useState, useCallback, useEffect, useRef} from 'react';
import {AppState, AppStateStatus} from 'react-native';
import {
  SyncStatus,
  SyncState,
  RealtimeSyncConfig,
} from '../types';

interface UseRealtimeSyncReturn {
  syncState: SyncState;
  config: RealtimeSyncConfig;
  updateConfig: (newConfig: Partial<RealtimeSyncConfig>) => void;
  triggerSync: (itemId: string, accountId?: string) => Promise<void>;
  pauseAutoSync: () => void;
  resumeAutoSync: () => void;
}

const DEFAULT_CONFIG: RealtimeSyncConfig = {
  enabled: true,
  intervalSeconds: 300, // 5 minutes
  autoSyncOnAppForeground: true,
  autoSyncOnNetworkReconnect: false,
  notifyOnNewTransactions: true,
};

const useRealtimeSync = (
  itemId?: string,
  accountId?: string,
): UseRealtimeSyncReturn => {
  const [syncState, setSyncState] = useState<SyncState>({
    status: 'idle',
  });
  const [config, setConfig] = useState<RealtimeSyncConfig>(DEFAULT_CONFIG);
  const [isPaused, setIsPaused] = useState(false);

  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const lastSyncTimeRef = useRef<number>(0);
  const appStateRef = useRef<AppStateStatus>(AppState.currentState);

  /**
   * Perform sync operation - UI only, no API call
   */
  const performSync = useCallback(async () => {
    if (!itemId || isPaused) return;

    setSyncState(prev => ({
      ...prev,
      status: 'syncing',
      message: 'Syncing transactions...',
    }));

    // UI only - implement actual sync in your backend integration
    setTimeout(() => {
      lastSyncTimeRef.current = Date.now();
      setSyncState({
        status: 'success',
        message: 'Sync completed',
        lastSyncTime: new Date().toISOString(),
        syncDuration: 1500,
      });
    }, 1500);
  }, [itemId, accountId, isPaused]);

  /**
   * Trigger manual sync
   */
  const triggerSync = useCallback(
    async (syncItemId: string, syncAccountId?: string) => {
      await performSync();
    },
    [performSync],
  );

  /**
   * Update configuration
   */
  const updateConfig = useCallback((newConfig: Partial<RealtimeSyncConfig>) => {
    setConfig(prev => ({
      ...prev,
      ...newConfig,
    }));
  }, []);

  /**
   * Pause automatic sync
   */
  const pauseAutoSync = useCallback(() => {
    setIsPaused(true);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  /**
   * Resume automatic sync
   */
  const resumeAutoSync = useCallback(() => {
    setIsPaused(false);
  }, []);

  /**
   * Setup automatic sync interval
   */
  useEffect(() => {
    if (!config.enabled || isPaused || !itemId) return;

    // Clear existing interval
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    // Setup new interval
    intervalRef.current = setInterval(() => {
      performSync();
    }, config.intervalSeconds * 1000);

    // Initial sync
    if (Date.now() - lastSyncTimeRef.current > config.intervalSeconds * 1000) {
      performSync();
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [config.enabled, config.intervalSeconds, isPaused, itemId, performSync]);

  /**
   * Handle app state changes
   */
  useEffect(() => {
    if (!config.autoSyncOnAppForeground) return;

    const subscription = AppState.addEventListener('change', nextAppState => {
      if (
        appStateRef.current.match(/inactive|background/) &&
        nextAppState === 'active'
      ) {
        // App has come to foreground
        if (!isPaused && itemId) {
          performSync();
        }
      }
      appStateRef.current = nextAppState;
    });

    return () => {
      subscription.remove();
    };
  }, [config.autoSyncOnAppForeground, isPaused, itemId, performSync]);

  return {
    syncState,
    config,
    updateConfig,
    triggerSync,
    pauseAutoSync,
    resumeAutoSync,
  };
};

export default useRealtimeSync;

