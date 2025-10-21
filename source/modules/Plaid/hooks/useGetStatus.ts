import {useState, useEffect, useRef, useCallback} from 'react';
import useApi from '../../../hooks/useApi';

export type ImportStatusResponse = {
  success: boolean;
  importStatus: {
    status: 'in-progress' | 'completed' | 'failed';
    percentComplete: number;
    processedTransactions: number;
    totalTransactions: number;
    startedAt: string;
    completedAt: string | null;
    estimatedTimeRemaining: string | null;
  };
};

type UseGetStatusParams = {
  itemId?: string;
  autoStart?: boolean;
  pollingInterval?: number;
};

const useGetStatus = ({
  itemId = '',
  autoStart = false,
  pollingInterval = 3000,
}: UseGetStatusParams = {}) => {
  const [importStatus, setImportStatus] = useState<
    ImportStatusResponse['importStatus'] | null
  >(null);
  const [isPolling, setIsPolling] = useState(false);
  const pollingIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const mountedRef = useRef(true);
  const currentItemIdRef = useRef(itemId);

  // Create API hook without the itemId in URL initially
  const {loading: isGetStatusLoading, makeApiCall: getStatusApiCall} = useApi({
    url: '/plaid/import-status',
    method: 'GET',
  });

  const getSyncStatus = useCallback(async () => {
    if (!itemId) {
      console.warn('Cannot fetch sync status: itemId is required');
      return null;
    }

    // Make API call with dynamic itemId in URL
    const {response, error} = await getStatusApiCall<
      undefined,
      ImportStatusResponse
    >(undefined, `/plaid/import-status/${itemId}`);

    if (error) {
      console.error(`Error fetching sync status for itemId ${itemId}:`, error);
      return null;
    }

    if (response?.success && mountedRef.current) {
      console.log(`✅ Sync status for ${itemId}:`, response.importStatus.status);
      setImportStatus(response.importStatus);
      return response.importStatus;
    }

    return null;
  }, [itemId, getStatusApiCall]);

  const startPolling = useCallback(() => {
    if (!itemId) {
      console.warn('Cannot start polling: itemId is required');
      return;
    }
    
    if (isPolling) {
      console.log(`Already polling for itemId: ${itemId}`);
      return;
    }

    currentItemIdRef.current = itemId;
    setIsPolling(true);
    console.log(`🔄 Starting status polling for itemId: ${itemId}`);

    // Immediate first check
    getSyncStatus();

    // Set up interval
    pollingIntervalRef.current = setInterval(async () => {
      const status = await getSyncStatus();

      // Stop polling if completed or failed
      if (status && (status.status === 'completed' || status.status === 'failed')) {
        console.log(`⏹️ Polling complete for ${itemId}: ${status.status}`);
        stopPolling();
      }
    }, pollingInterval);
  }, [itemId, isPolling, pollingInterval, getSyncStatus]);

  const stopPolling = useCallback(() => {
    if (pollingIntervalRef.current) {
      console.log(`⏹️ Stopping status polling for itemId: ${currentItemIdRef.current}`);
      clearInterval(pollingIntervalRef.current);
      pollingIntervalRef.current = null;
    }
    setIsPolling(false);
  }, []);

  // Reset state when itemId changes
  useEffect(() => {
    if (currentItemIdRef.current !== itemId) {
      console.log(`📌 ItemId changed from ${currentItemIdRef.current} to ${itemId}, resetting state`);
      
      // Stop any ongoing polling
      stopPolling();
      
      // Reset status for new itemId
      setImportStatus(null);
      currentItemIdRef.current = itemId;
    }
  }, [itemId, stopPolling]);

  // Auto-start polling if enabled
  useEffect(() => {
    if (autoStart && itemId) {
      startPolling();
    }

    return () => {
      mountedRef.current = false;
      stopPolling();
    };
  }, [autoStart, itemId, startPolling, stopPolling]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      mountedRef.current = false;
      if (pollingIntervalRef.current) {
        clearInterval(pollingIntervalRef.current);
      }
    };
  }, []);

  return {
    importStatus,
    isGetStatusLoading,
    isPolling,
    getSyncStatus,
    startPolling,
    stopPolling,
  };
};

export default useGetStatus;