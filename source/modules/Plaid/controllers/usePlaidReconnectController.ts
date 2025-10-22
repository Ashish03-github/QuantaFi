/**
 * Plaid Reconnect Controller
 * Handles the complete Plaid update/reconnect flow for disconnected bank accounts
 * 
 * RECONNECTION FLOW:
 * 1. Get reconnection link token from backend (update mode)
 * 2. Launch Plaid Link SDK with the token
 * 3. User re-authenticates with their bank
 * 4. Handle success/error callbacks
 * 5. Refresh account data after successful reconnection
 */

import { useState, useCallback } from 'react';
import {
  create,
  open,
  destroy,
  LinkIOSPresentationStyle,
  LinkLogLevel,
  LinkSuccess,
} from 'react-native-plaid-link-sdk';
import { useToast } from '../../../hooks';
import { PlaidError } from '../types';
import useReconnectBankAccount from '../hooks/useReconnectBankAccount';
import { useGetBankAccounts, useSyncData } from '../hooks';
import useMarkReconnectionComplete from '../hooks/useMarkReconnectionComplete';

interface UsePlaidReconnectControllerReturn {
  initiateReconnection: (itemId: string, institutionId: string, institutionName: string) => Promise<boolean>;
  isReconnecting: boolean;
  reconnectionError: PlaidError | null;
  isReconnectionSuccess: boolean;
  resetReconnection: () => void;
}

const usePlaidReconnectController = (): UsePlaidReconnectControllerReturn => {
  const [isReconnecting, setIsReconnecting] = useState(false);
  const [reconnectionError, setReconnectionError] = useState<PlaidError | null>(null);
  const [isReconnectionSuccess, setIsReconnectionSuccess] = useState(false);

  const { showToast } = useToast();
  const { getReconnectionToken, isLoadingToken, clearToken } = useReconnectBankAccount();
  const { fetchAccounts } = useGetBankAccounts();
  const { isMarkReconnectionLoading, markReconnectComplete } = useMarkReconnectionComplete()
  const { syncData } = useSyncData()

  const handleReconnectionSuccess = useCallback(
    async (linkSuccess: LinkSuccess, institutionName: string, itemId: string) => {
      setIsReconnectionSuccess(true);
      try {
        // Step 1: Mark reconnection as complete
        await markReconnectComplete(itemId);

        // Step 2: Sync data for the reconnected institution
        await syncData(itemId);

        // Step 3: Refresh the accounts list to get updated status
        await fetchAccounts();

        // showToast('success', `${institutionName} reconnected successfully`);
      } catch (error) {
        console.error('Error during reconnection completion:', error);
        showToast('error', 'Reconnection completed but failed to refresh data');
      }

      clearToken();

      // Hide success state after 3 seconds
      setTimeout(() => {
        setIsReconnectionSuccess(false);
      }, 3000);
    },
    [markReconnectComplete, syncData, fetchAccounts, clearToken, showToast]
  );

  const handleReconnectionError = useCallback(
    (error: PlaidError, institutionName: string) => {
      clearToken();
    },
    [showToast, clearToken]
  );

  const initiateReconnection = useCallback(
    async (itemId: string, institutionId: string, institutionName: string): Promise<boolean> => {
      if (!itemId) {
        showToast('error', 'No account ID provided');
        return false;
      }

      setIsReconnecting(true);
      setReconnectionError(null);

      try {
        const tokenResponse = await getReconnectionToken(itemId);

        if (!tokenResponse?.link_token) {
          const error: PlaidError = {
            errorType: 'RECONNECTION_ERROR',
            errorCode: 'TOKEN_FETCH_FAILED',
            errorMessage: 'Failed to get reconnection token',
          };
          handleReconnectionError(error, institutionName);
          setIsReconnecting(false);
          return false;
        }


        // Step 2: Destroy any existing Plaid instances
        try {
          destroy();
        } catch (destroyError) {

        }

        try {
          create({
            token: tokenResponse.link_token,
            logLevel: LinkLogLevel.ERROR,
            noLoadingState: false,
          });
        } catch (createError: any) {
          console.error(`❌ [${institutionName}] Failed to create Plaid Link:`, createError);
          const plaidError: PlaidError = {
            errorType: 'LINK_CREATION_ERROR',
            errorCode: 'CREATE_FAILED',
            errorMessage: createError?.message || 'Failed to create Plaid Link instance',
          };
          handleReconnectionError(plaidError, institutionName);
          setIsReconnecting(false);
          return false;
        }

        // Step 4: Open Plaid Link for user re-authentication
        try {
          open({
            iOSPresentationStyle: LinkIOSPresentationStyle.MODAL,
            logLevel: LinkLogLevel.ERROR,
            onSuccess: async (linkSuccess: LinkSuccess) => {
              console.log("RECONNECTION PLAID RESPONSE =>", linkSuccess)
              try {
                await handleReconnectionSuccess(linkSuccess, institutionName, itemId);
              } catch (successError) {
                console.error(`❌ Error in success handler:`, successError);
              } finally {
                setIsReconnecting(false);
              }
            },
            onExit: (exit) => {
              // Handle exit scenarios
              if (exit.error) {
                const plaidError: PlaidError = {
                  errorType: exit.error.errorType || 'RECONNECTION_ERROR',
                  errorCode: exit.error.errorCode || 'USER_EXIT',
                  errorMessage: exit.error.errorMessage || 'Reconnection was cancelled',
                };
                handleReconnectionError(plaidError, institutionName);
              } else if (exit.metadata?.status === 'requires_credentials') {
                showToast('warning', 'Reconnection cancelled');
              } else if (exit.metadata?.status === 'requires_questions' ||
                exit.metadata?.status === 'requires_selections' ||
                exit.metadata?.status === 'requires_code') {
                showToast('warning', 'Reconnection cancelled');
              } else if (exit.metadata?.status !== 'connected') {
              }

              setIsReconnecting(false);
            },
          });

        } catch (openError: any) {
          console.error(`❌ [${institutionName}] Failed to open Plaid Link:`, openError);
          const plaidError: PlaidError = {
            errorType: 'LINK_OPEN_ERROR',
            errorCode: 'OPEN_FAILED',
            errorMessage: openError?.message || 'Failed to open Plaid Link',
          };
          handleReconnectionError(plaidError, institutionName);
          setIsReconnecting(false);
          return false;
        }

        return true;
      } catch (error: any) {
        console.error(`❌ [${institutionName}] Reconnection error:`, error);
        const plaidError: PlaidError = {
          errorType: 'RECONNECTION_ERROR',
          errorCode: 'RECONNECT_FAILED',
          errorMessage: error?.message || 'An error occurred during reconnection',
        };
        handleReconnectionError(plaidError, institutionName);
        setIsReconnecting(false);
        return false;
      }
    },
    [getReconnectionToken, handleReconnectionSuccess, handleReconnectionError, showToast]
  );

  const resetReconnection = useCallback(() => {
    setIsReconnecting(false);
    setReconnectionError(null);
    setIsReconnectionSuccess(false);
    clearToken();
  }, [clearToken]);

  return {
    initiateReconnection,
    isReconnecting: isReconnecting || isLoadingToken,
    reconnectionError,
    isReconnectionSuccess,
    resetReconnection,
  };
};

export default usePlaidReconnectController;

