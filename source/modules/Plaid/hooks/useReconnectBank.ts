/**
 * useReconnectBank Hook - UI Only (No API calls)
 * Handles bank reconnection UI state
 */

import {useState, useCallback} from 'react';
import {
  create,
  open,
  LinkLogLevel,
  LinkIOSPresentationStyle,
} from 'react-native-plaid-link-sdk';
import {
  ReconnectionState,
  PlaidError,
} from '../types';
import {RetryManager} from '../utils/reconnectionRetry';

interface UseReconnectBankReturn {
  initiateReconnection: (itemId: string, institutionId: string) => Promise<boolean>;
  reconnectionState: ReconnectionState;
  isReconnecting: boolean;
  error: PlaidError | null;
  resetReconnection: () => void;
}

const retryManager = new RetryManager({
  maxAttempts: 3,
  initialDelay: 5000, // 5 seconds
  maxDelay: 30000, // 30 seconds
});

const useReconnectBank = (): UseReconnectBankReturn => {
  const [reconnectionState, setReconnectionState] = useState<ReconnectionState>({
    isRequired: false,
    attemptCount: 0,
    maxAttemptsReached: false,
  });
  const [isReconnecting, setIsReconnecting] = useState(false);
  const [error, setError] = useState<PlaidError | null>(null);

  /**
   * Handle successful reconnection - UI only
   */
  const handleReconnectionSuccess = useCallback(
    async (publicToken: string, metadata: any, itemId: string) => {
      retryManager.recordAttempt(itemId, true);

      setReconnectionState({
        isRequired: false,
        attemptCount: 0,
        maxAttemptsReached: false,
      });

      // UI only - implement actual API call in your backend integration
      return true;
    },
    [],
  );

  /**
   * Initiate reconnection flow - UI only, no API call
   */
  const initiateReconnection = useCallback(
    async (itemId: string, institutionId: string): Promise<boolean> => {
      setIsReconnecting(true);
      setError(null);

      // Check if can retry
      if (!retryManager.canRetry(itemId)) {
        const plaidError: PlaidError = {
          errorType: 'RECONNECTION_ERROR',
          errorCode: 'MAX_ATTEMPTS_EXCEEDED',
          errorMessage: 'Maximum reconnection attempts reached. Please contact support.',
        };
        setError(plaidError);
        setReconnectionState(prev => ({
          ...prev,
          maxAttemptsReached: true,
        }));
        setIsReconnecting(false);
        return false;
      }

      const state = retryManager.getState(itemId);
      const attemptNumber = (state?.attemptNumber || 0) + 1;

      setReconnectionState({
        isRequired: true,
        itemId,
        attemptCount: attemptNumber,
        maxAttemptsReached: false,
      });

      // UI only - implement actual Plaid Link update mode in your integration
      setIsReconnecting(false);
      return true;
    },
    [handleReconnectionSuccess],
  );

  /**
   * Reset reconnection state
   */
  const resetReconnection = useCallback(() => {
    setReconnectionState({
      isRequired: false,
      attemptCount: 0,
      maxAttemptsReached: false,
    });
    setError(null);
  }, []);

  return {
    initiateReconnection,
    reconnectionState,
    isReconnecting,
    error,
    resetReconnection,
  };
};

export default useReconnectBank;

