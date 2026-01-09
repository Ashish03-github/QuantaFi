import { useCallback, useState } from 'react';
import useApi from '../../../hooks/useApi';
import { useToast } from '../../../hooks';

type PinAccountRequest = {
  pinAccount: boolean;
};

type PinAccountData = {
  itemId: string;
  accountId: string;
  accountName: string;
  institutionName: string;
  pinAccount: boolean;
};

type PinAccountResponse = {
  success: boolean;
  message: string;
  data?: PinAccountData;
};

interface UsePinAccountReturn {
  pinAccount: (itemId: string, accountId: string, currentPinState?: boolean) => Promise<{
    success: boolean;
    error?: any;
  }>;
  isPinning: boolean;
  pinnedAccounts: Set<string>;
  isAccountPinned: (accountId: string) => boolean;
}

const usePinAccount = (): UsePinAccountReturn => {
  const [pinnedAccounts, setPinnedAccounts] = useState<Set<string>>(new Set());
  const { loading: isPinning, makeApiCall } = useApi({
    url: '/plaid/accounts',
    method: 'PATCH',
  });

  const { showToast } = useToast();

  const pinAccount = useCallback(
    async (itemId: string, accountId: string, currentPinState?: boolean) => {
      if (!itemId || !accountId) {
        showToast('error', 'Item ID and Account ID are required');
        return { success: false };
      }

      // Check if account is already pinned - use currentPinState if provided, otherwise check hook state
      const isCurrentlyPinned = currentPinState !== undefined 
        ? currentPinState 
        : pinnedAccounts.has(accountId);
      const shouldPin = !isCurrentlyPinned;

      try {
        const { response, error } = await makeApiCall<
          PinAccountRequest,
          PinAccountResponse
        >(
          { pinAccount: shouldPin },
          `/plaid/accounts/${itemId}/${accountId}/pin`,
        );
        if (response?.success) {
          const pinnedAccountId = response.data?.accountId || accountId;
          if (response.data?.pinAccount) {
            setPinnedAccounts(prev => new Set(prev).add(pinnedAccountId));
          } else {
            setPinnedAccounts(prev => {
              const newSet = new Set(prev);
              newSet.delete(pinnedAccountId);
              return newSet;
            });
          }

          showToast(
            'success',
            response?.message ||
            (shouldPin ? 'Account pinned successfully' : 'Account unpinned successfully'),
          );
          return { success: true, data: response.data };
        }

        if (error) {
          showToast(
            'error',
            error.message ||
            (shouldPin ? 'Failed to pin account' : 'Failed to unpin account'),
          );
          return { success: false, error };
        }

        return { success: false };
      } catch (error: any) {
        const errorMessage =
          error?.message ||
          (shouldPin
            ? 'An error occurred while pinning account'
            : 'An error occurred while unpinning account');
        showToast('error', errorMessage);
        return { success: false, error: errorMessage };
      }
    },
    [makeApiCall, showToast, pinnedAccounts],
  );

  const isAccountPinned = useCallback(
    (accountId: string): boolean => {
      return pinnedAccounts.has(accountId);
    },
    [pinnedAccounts],
  );

  return {
    pinAccount,
    isPinning,
    pinnedAccounts,
    isAccountPinned,
  };
};

export default usePinAccount;

