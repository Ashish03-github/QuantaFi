/**
 * useHistoricalImport Hook - UI Only (No API calls)
 * Manages historical transaction import UI state
 */

import {useState, useCallback, useRef} from 'react';
import {
  ImportProgress,
  HistoricalImportRequest,
  PlaidError,
} from '../types';

interface UseHistoricalImportReturn {
  startImport: (request: HistoricalImportRequest) => Promise<boolean>;
  cancelImport: () => void;
  progress: ImportProgress;
  isImporting: boolean;
  error: PlaidError | null;
}

const BATCH_SIZE = 500;
const POLLING_INTERVAL = 2000; // 2 seconds

const useHistoricalImport = (): UseHistoricalImportReturn => {
  const [progress, setProgress] = useState<ImportProgress>({
    status: 'idle',
    percentage: 0,
    currentBatch: 0,
    totalBatches: 0,
    transactionsImported: 0,
    transactionsTotal: 0,
    startTime: '',
    errorCount: 0,
    duplicatesFound: 0,
  });
  const [isImporting, setIsImporting] = useState(false);
  const [error, setError] = useState<PlaidError | null>(null);

  const pollingIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const importIdRef = useRef<string | null>(null);

  /**
   * Start historical import - UI only, no API call
   */
  const startImport = useCallback(
    async (request: HistoricalImportRequest): Promise<boolean> => {
      setIsImporting(true);
      setError(null);

      // Initialize progress
      const initialProgress: ImportProgress = {
        status: 'importing',
        percentage: 0,
        currentBatch: 0,
        totalBatches: 10,
        transactionsImported: 0,
        transactionsTotal: 1000,
        startTime: new Date().toISOString(),
        errorCount: 0,
        duplicatesFound: 0,
      };

      setProgress(initialProgress);
      
      // UI only - implement actual API call in your backend integration
      return true;
    },
    [],
  );

  /**
   * Cancel ongoing import - UI only
   */
  const cancelImport = useCallback(async () => {
    if (pollingIntervalRef.current) {
      clearInterval(pollingIntervalRef.current);
      pollingIntervalRef.current = null;
    }

    setProgress(prev => ({
      ...prev,
      status: 'cancelled',
    }));

    setIsImporting(false);
  }, []);

  return {
    startImport,
    cancelImport,
    progress,
    isImporting,
    error,
  };
};

export default useHistoricalImport;

