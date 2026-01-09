import { useState } from 'react';
import useApi from '../../../hooks/useApi';

type Payload = {
  itemId: string;
};

export type DataSyncResponse = {
  success: boolean;
  message: string;
  itemId: string;
  institutionName: string;
  syncStatus: 'in-progress' | 'completed' | 'failed';
  startDate: string;
  endDate: string;
};

const useSyncData = () => {
  const [lastSyncTime, setLastSyncTime] = useState<string | undefined>();
  const [syncError, setSyncError] = useState<string | undefined>();

  const { loading: isSyncLoading, makeApiCall: syncDataApiCall } = useApi({
    url: '/plaid/sync-data',
    method: 'POST',
  });

  const syncData = async (itemId: string) => {
    if (!itemId) {
      const errorMsg = 'Item ID is required for sync';
      setSyncError(errorMsg);
      return { success: false, error: errorMsg };
    }

    setSyncError(undefined);

    const { response, error } = await syncDataApiCall<Payload, DataSyncResponse>({
      itemId,
    });

    if (error) {
      setSyncError(error.message || 'Failed to sync data');
      return { success: false, error: error.message };
    }

    if (response?.success) {
      setLastSyncTime(new Date().toISOString());
      return { success: true, data: response };
    }

    const unknownError = 'Unknown error occurred during sync';
    return { success: false, error: unknownError };
  };

  return {
    syncData,
    isSyncLoading,
    lastSyncTime,
    syncError,
  };
};

export default useSyncData;