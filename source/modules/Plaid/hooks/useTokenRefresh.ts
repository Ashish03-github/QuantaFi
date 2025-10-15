/**
 * useTokenRefresh Hook - UI Only (No API calls)
 * Manages token refresh UI state
 */

import {useState, useCallback, useEffect, useRef} from 'react';
import {
  TokenRefreshState,
  PlaidError,
} from '../types';

interface UseTokenRefreshReturn {
  refreshState: TokenRefreshState;
  refreshToken: (itemId: string) => Promise<boolean>;
  scheduleRefresh: (itemId: string, expiresAt: string) => void;
  cancelScheduledRefresh: (itemId: string) => void;
}

const MAX_RETRY_ATTEMPTS = 3;
const REFRESH_BUFFER_HOURS = 2; // Refresh 2 hours before expiration

const useTokenRefresh = (): UseTokenRefreshReturn => {
  const [refreshState, setRefreshState] = useState<TokenRefreshState>({
    isRefreshing: false,
    failureCount: 0,
  });

  const scheduledRefreshesRef = useRef<Map<string, NodeJS.Timeout>>(new Map());
  const retryCountRef = useRef<Map<string, number>>(new Map());

  /**
   * Refresh access token - UI only, no API call
   */
  const refreshToken = useCallback(
    async (itemId: string): Promise<boolean> => {
      const currentRetries = retryCountRef.current.get(itemId) || 0;

      if (currentRetries >= MAX_RETRY_ATTEMPTS) {
        setRefreshState(prev => ({
          ...prev,
          isRefreshing: false,
          lastError: 'Maximum retry attempts reached',
        }));
        return false;
      }

      setRefreshState(prev => ({
        ...prev,
        isRefreshing: true,
        lastError: undefined,
      }));

      // UI only - implement actual API call in your backend integration
      setTimeout(() => {
        retryCountRef.current.set(itemId, 0);
        setRefreshState({
          isRefreshing: false,
          lastRefresh: new Date().toISOString(),
          failureCount: 0,
        });
      }, 1000);

      return true;
    },
    [],
  );

  /**
   * Schedule automatic refresh before expiration
   */
  const scheduleRefresh = useCallback(
    (itemId: string, expiresAt: string) => {
      // Cancel existing scheduled refresh
      const existing = scheduledRefreshesRef.current.get(itemId);
      if (existing) {
        clearTimeout(existing);
      }

      const expirationTime = new Date(expiresAt).getTime();
      const refreshTime =
        expirationTime - REFRESH_BUFFER_HOURS * 60 * 60 * 1000;
      const now = Date.now();
      const delay = Math.max(0, refreshTime - now);

      const timeout = setTimeout(() => {
        refreshToken(itemId);
      }, delay);

      scheduledRefreshesRef.current.set(itemId, timeout);

      setRefreshState(prev => ({
        ...prev,
        nextRefresh: new Date(refreshTime).toISOString(),
      }));
    },
    [refreshToken],
  );

  /**
   * Cancel scheduled refresh
   */
  const cancelScheduledRefresh = useCallback((itemId: string) => {
    const existing = scheduledRefreshesRef.current.get(itemId);
    if (existing) {
      clearTimeout(existing);
      scheduledRefreshesRef.current.delete(itemId);
    }
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      scheduledRefreshesRef.current.forEach(timeout => clearTimeout(timeout));
      scheduledRefreshesRef.current.clear();
    };
  }, []);

  return {
    refreshState,
    refreshToken,
    scheduleRefresh,
    cancelScheduledRefresh,
  };
};

export default useTokenRefresh;

