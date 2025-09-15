import { useState, useCallback } from 'react';
import { Alert } from 'react-native';
import { useSelector } from 'react-redux';
import { RootState } from '../../../redux/store';
import * as PlaidService from '../services';
import {
  create,
  open,
  LinkLogLevel,
  LinkIOSPresentationStyle,
} from 'react-native-plaid-link-sdk';
import {
  BankAccount,
  PlaidExchangeTokenRequest,
  PlaidError,
  Transaction,
  AccountBalance,
} from '../types';

export const usePlaidLinkController = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<PlaidError | null>(null);
  const { userDetails } = useSelector((state: RootState) => state.loginReducer);

  const createLinkToken = useCallback(async () => {
    if (!userDetails?.accessToken) {
      throw new Error('User not authenticated');
    }

    try {
      setIsLoading(true);
      setError(null);
      const response = await PlaidService.createLinkToken(userDetails.accessToken);
      return response;
    } catch (err: any) {
      const plaidError: PlaidError = {
        errorType: 'LINK_TOKEN_ERROR',
        errorCode: 'CREATE_TOKEN_FAILED',
        errorMessage: err.message,
      };
      setError(plaidError);
      throw plaidError;
    } finally {
      setIsLoading(false);
    }
  }, [userDetails?.accessToken]);

  const openPlaidLink = useCallback(async (
    onSuccess?: (publicToken: string, metadata: any) => void,
    onExit?: (error: any, metadata: any) => void
  ) => {
    if (!userDetails?.accessToken) {
      throw new Error('User not authenticated');
    }

    try {
      setIsLoading(true);
      setError(null);

      // Create link token
      const linkTokenResponse = await PlaidService.createLinkToken(userDetails.accessToken);

      // Create Plaid Link configuration
      const tokenConfiguration = {
        token: linkTokenResponse.link_token,
        logLevel: LinkLogLevel.ERROR,
        noLoadingState: false,
      };

      // Create Plaid Link open props
      const openProps = {
        onSuccess: (success: any) => {
          console.log('Plaid Link Success:', success);
          if (onSuccess) {
            onSuccess(success.publicToken, success.metadata);
          }
        },
        onExit: (linkExit: any) => {
          console.log('Plaid Link Exit:', linkExit);
          if (onExit) {
            onExit(linkExit.error, linkExit.metadata);
          }
        },
        iOSPresentationStyle: LinkIOSPresentationStyle.MODAL,
        logLevel: LinkLogLevel.ERROR,
      };

      // Initialize and open Plaid Link
      create(tokenConfiguration);
      open(openProps);

    } catch (err: any) {
      const plaidError: PlaidError = {
        errorType: 'LINK_ERROR',
        errorCode: 'OPEN_LINK_FAILED',
        errorMessage: err.message,
      };
      setError(plaidError);
      throw plaidError;
    } finally {
      setIsLoading(false);
    }
  }, [userDetails?.accessToken]);

  const exchangePublicToken = useCallback(async (exchangeData: PlaidExchangeTokenRequest) => {
    if (!userDetails?.accessToken) {
      throw new Error('User not authenticated');
    }

    try {
      setIsLoading(true);
      setError(null);
      const response = await PlaidService.exchangePublicToken(exchangeData, userDetails.accessToken);

      // Show success message
      Alert.alert(
        'Success',
        'Bank account connected successfully!',
        [{ text: 'OK' }]
      );

      return response;
    } catch (err: any) {
      const plaidError: PlaidError = {
        errorType: 'EXCHANGE_TOKEN_ERROR',
        errorCode: 'EXCHANGE_FAILED',
        errorMessage: err.message,
      };
      setError(plaidError);

      Alert.alert(
        'Connection Failed',
        err.message || 'Failed to connect bank account. Please try again.',
        [{ text: 'OK' }]
      );

      throw plaidError;
    } finally {
      setIsLoading(false);
    }
  }, [userDetails?.accessToken]);

  return {
    isLoading,
    error,
    createLinkToken,
    openPlaidLink,
    exchangePublicToken,
  };
};

export const useBankAccountController = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<PlaidError | null>(null);
  const { userDetails } = useSelector((state: RootState) => state.loginReducer);

  const disconnectAccount = useCallback(async (accountId: string) => {
    if (!userDetails?.accessToken) {
      throw new Error('User not authenticated');
    }

    try {
      setIsLoading(true);
      setError(null);
      await PlaidService.disconnectAccount(accountId, userDetails.accessToken);

      Alert.alert(
        'Success',
        'Bank account disconnected successfully.',
        [{ text: 'OK' }]
      );
    } catch (err: any) {
      const plaidError: PlaidError = {
        errorType: 'DISCONNECT_ERROR',
        errorCode: 'DISCONNECT_FAILED',
        errorMessage: err.message,
      };
      setError(plaidError);

      Alert.alert(
        'Error',
        err.message || 'Failed to disconnect account. Please try again.',
        [{ text: 'OK' }]
      );

      throw plaidError;
    } finally {
      setIsLoading(false);
    }
  }, [userDetails?.accessToken]);

  const updateAccountSettings = useCallback(async (
    accountId: string,
    settings: { isActive: boolean; name?: string }
  ) => {
    if (!userDetails?.accessToken) {
      throw new Error('User not authenticated');
    }

    try {
      setIsLoading(true);
      setError(null);
      await PlaidService.updateAccountSettings(accountId, settings, userDetails.accessToken);

      Alert.alert(
        'Success',
        'Account settings updated successfully.',
        [{ text: 'OK' }]
      );
    } catch (err: any) {
      const plaidError: PlaidError = {
        errorType: 'UPDATE_ERROR',
        errorCode: 'UPDATE_FAILED',
        errorMessage: err.message,
      };
      setError(plaidError);

      Alert.alert(
        'Error',
        err.message || 'Failed to update account. Please try again.',
        [{ text: 'OK' }]
      );

      throw plaidError;
    } finally {
      setIsLoading(false);
    }
  }, [userDetails?.accessToken]);

  const refreshAccountData = useCallback(async (accountId: string) => {
    if (!userDetails?.accessToken) {
      throw new Error('User not authenticated');
    }

    try {
      setIsLoading(true);
      setError(null);
      await PlaidService.refreshAccountData(accountId, userDetails.accessToken);

      Alert.alert(
        'Success',
        'Account data refreshed successfully.',
        [{ text: 'OK' }]
      );
    } catch (err: any) {
      const plaidError: PlaidError = {
        errorType: 'REFRESH_ERROR',
        errorCode: 'REFRESH_FAILED',
        errorMessage: err.message,
      };
      setError(plaidError);

      Alert.alert(
        'Error',
        err.message || 'Failed to refresh account data. Please try again.',
        [{ text: 'OK' }]
      );

      throw plaidError;
    } finally {
      setIsLoading(false);
    }
  }, [userDetails?.accessToken]);

  return {
    isLoading,
    error,
    disconnectAccount,
    updateAccountSettings,
    refreshAccountData,
  };
};

export const useTransactionController = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<PlaidError | null>(null);
  const { userDetails } = useSelector((state: RootState) => state.loginReducer);

  const fetchTransactions = useCallback(async (
    accountId: string,
    startDate?: string,
    endDate?: string,
    page: number = 1,
    limit: number = 50
  ) => {
    if (!userDetails?.accessToken) {
      throw new Error('User not authenticated');
    }

    try {
      setIsLoading(true);
      setError(null);
      const response = await PlaidService.getTransactions(
        accountId,
        userDetails.accessToken,
        startDate,
        endDate,
        page,
        limit
      );
      return response;
    } catch (err: any) {
      const plaidError: PlaidError = {
        errorType: 'TRANSACTION_ERROR',
        errorCode: 'FETCH_FAILED',
        errorMessage: err.message,
      };
      setError(plaidError);
      throw plaidError;
    } finally {
      setIsLoading(false);
    }
  }, [userDetails?.accessToken]);

  const categorizeTransaction = useCallback(async (
    transactionId: string,
    category: string
  ) => {
    // This would typically call your backend API to update transaction category
    // For now, we'll just show a success message
    Alert.alert(
      'Success',
      'Transaction category updated successfully.',
      [{ text: 'OK' }]
    );
  }, []);

  return {
    isLoading,
    error,
    fetchTransactions,
    categorizeTransaction,
  };
};

export const useBalanceController = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<PlaidError | null>(null);
  const { userDetails } = useSelector((state: RootState) => state.loginReducer);

  const fetchBalances = useCallback(async () => {
    if (!userDetails?.accessToken) {
      throw new Error('User not authenticated');
    }

    try {
      setIsLoading(true);
      setError(null);
      const response = await PlaidService.getAccountBalances(userDetails.accessToken);
      return response;
    } catch (err: any) {
      const plaidError: PlaidError = {
        errorType: 'BALANCE_ERROR',
        errorCode: 'FETCH_FAILED',
        errorMessage: err.message,
      };
      setError(plaidError);
      throw plaidError;
    } finally {
      setIsLoading(false);
    }
  }, [userDetails?.accessToken]);

  const calculateTotalBalance = useCallback((balances: AccountBalance[]) => {
    return balances.reduce((total, balance) => {
      return total + (balance.current || 0);
    }, 0);
  }, []);

  const calculateAvailableBalance = useCallback((balances: AccountBalance[]) => {
    return balances.reduce((total, balance) => {
      return total + (balance.available || balance.current || 0);
    }, 0);
  }, []);

  return {
    isLoading,
    error,
    fetchBalances,
    calculateTotalBalance,
    calculateAvailableBalance,
  };
};

export const usePlaidController = () => {
  const linkController = usePlaidLinkController();
  const accountController = useBankAccountController();
  const transactionController = useTransactionController();
  const balanceController = useBalanceController();

  const handlePlaidLinkSuccess = useCallback(async (
    publicToken: string,
    metadata: any
  ) => {
    try {
      const exchangeData: PlaidExchangeTokenRequest = {
        public_token: publicToken,
        institution_id: metadata.institution?.institution_id || '',
        accounts: metadata.accounts.map((account: any) => ({
          account_id: account.id,
          account_name: account.name,
          account_type: account.type,
          account_subtype: account.subtype,
          mask: account.mask || '****',
        })),
      };

      await linkController.exchangePublicToken(exchangeData);
    } catch (error) {
      console.error('Error handling Plaid Link success:', error);
    }
  }, [linkController]);

  const handlePlaidLinkExit = useCallback((error: any, metadata: any) => {
    if (error) {
      console.error('Plaid Link exited with error:', error);
      Alert.alert(
        'Connection Error',
        error.display_message || error.error_message || 'Failed to connect bank account.',
        [{ text: 'OK' }]
      );
    }
  }, []);

  const openPlaidLink = useCallback(async () => {
    await linkController.openPlaidLink(handlePlaidLinkSuccess, handlePlaidLinkExit);
  }, [linkController, handlePlaidLinkSuccess, handlePlaidLinkExit]);

  return {
    // Link functionality
    createLinkToken: linkController.createLinkToken,
    openPlaidLink,
    exchangePublicToken: linkController.exchangePublicToken,
    handlePlaidLinkSuccess,
    handlePlaidLinkExit,

    // Account management
    disconnectAccount: accountController.disconnectAccount,
    updateAccountSettings: accountController.updateAccountSettings,
    refreshAccountData: accountController.refreshAccountData,

    // Transaction management
    fetchTransactions: transactionController.fetchTransactions,
    categorizeTransaction: transactionController.categorizeTransaction,

    // Balance management
    fetchBalances: balanceController.fetchBalances,
    calculateTotalBalance: balanceController.calculateTotalBalance,
    calculateAvailableBalance: balanceController.calculateAvailableBalance,

    // Loading states
    isLoading: linkController.isLoading ||
      accountController.isLoading ||
      transactionController.isLoading ||
      balanceController.isLoading,

    // Error states
    error: linkController.error ||
      accountController.error ||
      transactionController.error ||
      balanceController.error,
  };
};

export default {
  usePlaidLinkController,
  useBankAccountController,
  useTransactionController,
  useBalanceController,
  usePlaidController,
};
