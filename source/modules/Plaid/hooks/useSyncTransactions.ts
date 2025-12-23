/**
 * Enhanced useSyncTransactions Hook
 * Features: Progress callbacks, loading states, status tracking
 */

import {useState, useCallback} from 'react';
import {SyncTransactionsPayload, SyncStatus, PlaidError} from '../types';

interface SyncProgress {
  percentage: number;
  currentCount: number;
  totalCount: number;
  message: string;
}

interface UseSyncTransactionsReturn {
  syncTransactions: (
    payload: SyncTransactionsPayload,
    onProgress?: (progress: SyncProgress) => void,
  ) => Promise<boolean>;
  isTransactionSyncIsLoading: boolean;
  syncStatus: SyncStatus;
  error: PlaidError | null;
  lastSyncTime?: string;
}

const useSyncTransactions = (): UseSyncTransactionsReturn => {
  const [isTransactionSyncIsLoading, setIsLoading] = useState(false);
  const [syncStatus, setSyncStatus] = useState<SyncStatus>('idle');
  const [error, setError] = useState<PlaidError | null>(null);
  const [lastSyncTime, setLastSyncTime] = useState<string | undefined>();

  const syncTransactions = useCallback(
    async (
      payload: SyncTransactionsPayload = {
        itemId: 'mqPKpm1K7eHNBNwAvEXKFkp67GoAKNfLMEbak',
        startDate: '2020-01-01',
        endDate: '2025-12-31',
      },
      onProgress?: (progress: SyncProgress) => void,
    ): Promise<boolean> => {
      setIsLoading(true);
      setSyncStatus('syncing');
      setError(null);

      // UI only - implement actual API call in your backend integration
      
      // Simulate progress updates
      if (onProgress) {
        const progressSteps = [0, 25, 50, 75, 100];
        progressSteps.forEach((percentage, index) => {
          setTimeout(() => {
            onProgress({
              percentage,
              currentCount: Math.floor((percentage / 100) * 1000),
              totalCount: 1000,
              message:
                percentage === 100
                  ? 'Sync complete'
                  : `Syncing transactions... ${percentage}%`,
            });
          }, index * 500);
        });
      }

      // Simulate completion
      setTimeout(() => {
        setSyncStatus('success');
        setLastSyncTime(new Date().toISOString());
        setIsLoading(false);
      }, 2500);

      return true;
    },
    [],
  );

  return {
    syncTransactions,
    isTransactionSyncIsLoading,
    syncStatus,
    error,
    lastSyncTime,
  };
};

export default useSyncTransactions;