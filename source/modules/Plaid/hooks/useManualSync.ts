/**
 * useManualSync Hook - UI Only (No API calls)
 * Provides manual sync UI state management
 */

import {useState, useCallback} from 'react';
import {
  SyncStatus,
  PlaidError,
} from '../types';

interface UseManualSyncReturn {
  syncAccount: (itemId: string, accountId?: string) => Promise<boolean>;
  syncAllAccounts: () => Promise<boolean>;
  isSyncing: boolean;
  syncStatus: SyncStatus;
  error: PlaidError | null;
  lastSyncTime?: string;
  syncDuration?: number;
  syncedAccounts: number;
  newTransactions: number;
}

const useManualSync = (): UseManualSyncReturn => {
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncStatus, setSyncStatus] = useState<SyncStatus>('idle');
  const [error, setError] = useState<PlaidError | null>(null);
  const [lastSyncTime, setLastSyncTime] = useState<string | undefined>();
  const [syncDuration, setSyncDuration] = useState<number | undefined>();
  const [syncedAccounts, setSyncedAccounts] = useState(0);
  const [newTransactions, setNewTransactions] = useState(0);

  /**
   * Sync specific account - UI only, no API call
   */
  const syncAccount = useCallback(
    async (itemId: string, accountId?: string): Promise<boolean> => {
      setIsSyncing(true);
      setSyncStatus('syncing');
      setError(null);

      // Simulate sync duration for UI
      setTimeout(() => {
        setSyncStatus('success');
        setLastSyncTime(new Date().toISOString());
        setSyncDuration(1500);
        setIsSyncing(false);
      }, 1500);

      return true;
    },
    [],
  );

  /**
   * Sync all accounts - UI only, no API call
   */
  const syncAllAccounts = useCallback(async (): Promise<boolean> => {
    setIsSyncing(true);
    setSyncStatus('syncing');
    setError(null);

    // Simulate sync duration for UI
    setTimeout(() => {
      setSyncStatus('success');
      setLastSyncTime(new Date().toISOString());
      setSyncDuration(2000);
      setIsSyncing(false);
    }, 2000);

    return true;
  }, []);

  return {
    syncAccount,
    syncAllAccounts,
    isSyncing,
    syncStatus,
    error,
    lastSyncTime,
    syncDuration,
    syncedAccounts,
    newTransactions,
  };
};

export default useManualSync;

