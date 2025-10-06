// import { useState, useCallback } from 'react';
// import { Alert } from 'react-native';
// import { useSelector } from 'react-redux';
// import { RootState } from '../../../redux/store';
// import useApi from '../../../hooks/useApi';
// import useToast from '../../../hooks/useToast';
// import {
//   create,
//   open,
//   LinkLogLevel,
//   LinkIOSPresentationStyle,
// } from 'react-native-plaid-link-sdk';
// import {
//   BankAccount,
//   PlaidExchangeTokenRequest,
//   PlaidError,
//   Transaction,
//   AccountBalance,
// } from '../types';
// import usePlaidLinkController from './usePlaidLinkController';

// // Re-export the new usePlaidLinkController from the separate file
// export { default as usePlaidLinkController } from './usePlaidLinkController';

// export const useBankAccountController = () => {
//   const [error, setError] = useState<PlaidError | null>(null);
  
//   const { loading: isDisconnecting, makeApiCall: disconnectAccountApiCall } = useApi({
//     url: '/plaid/disconnect-account',
//     method: 'DELETE',
//   });
  
//   const { loading: isUpdating, makeApiCall: updateAccountApiCall } = useApi({
//     url: '/plaid/update-account',
//     method: 'PUT',
//   });
  
//   const { loading: isRefreshing, makeApiCall: refreshAccountApiCall } = useApi({
//     url: '/plaid/refresh-account',
//     method: 'POST',
//   });
  
//   const { showToast } = useToast();

//   const disconnectAccount = useCallback(async (accountId: string) => {
//     try {
//       setError(null);
//       const { response, error } = await disconnectAccountApiCall<{ accountId: string }, any>({ accountId });
      
//       if (response?.success) {
//         Alert.alert(
//           'Success',
//           'Bank account disconnected successfully.',
//           [{ text: 'OK' }]
//         );
//       } else if (response?.message) {
//         const plaidError: PlaidError = {
//           errorType: 'DISCONNECT_ERROR',
//           errorCode: 'DISCONNECT_FAILED',
//           errorMessage: response.message,
//         };
//         setError(plaidError);
//         showToast('error', response.message);
        
//         Alert.alert(
//           'Error',
//           response.message || 'Failed to disconnect account. Please try again.',
//           [{ text: 'OK' }]
//         );
//         throw plaidError;
//       }
      
//       if (error) {
//         const plaidError: PlaidError = {
//           errorType: 'DISCONNECT_ERROR',
//           errorCode: 'DISCONNECT_FAILED',
//           errorMessage: error.message,
//         };
//         setError(plaidError);
//         showToast('error', error.message);
        
//         Alert.alert(
//           'Error',
//           error.message || 'Failed to disconnect account. Please try again.',
//           [{ text: 'OK' }]
//         );
//         throw plaidError;
//       }
//     } catch (err: any) {
//       const plaidError: PlaidError = {
//         errorType: 'DISCONNECT_ERROR',
//         errorCode: 'DISCONNECT_FAILED',
//         errorMessage: err.message,
//       };
//       setError(plaidError);
//       showToast('error', err.message);
      
//       Alert.alert(
//         'Error',
//         err.message || 'Failed to disconnect account. Please try again.',
//         [{ text: 'OK' }]
//       );
//       throw plaidError;
//     }
//   }, [disconnectAccountApiCall, showToast]);

//   const updateAccountSettings = useCallback(async (
//     accountId: string,
//     settings: { isActive: boolean; name?: string }
//   ) => {
//     try {
//       setError(null);
//       const { response, error } = await updateAccountApiCall<{ accountId: string; isActive: boolean; name?: string }, any>({ accountId, ...settings });

//       if (response?.success) {
//         Alert.alert(
//           'Success',
//           'Account settings updated successfully.',
//           [{ text: 'OK' }]
//         );
//       } else if (response?.message) {
//         const plaidError: PlaidError = {
//           errorType: 'UPDATE_ERROR',
//           errorCode: 'UPDATE_FAILED',
//           errorMessage: response.message,
//         };
//         setError(plaidError);
//         showToast('error', response.message);
        
//         Alert.alert(
//           'Error',
//           response.message || 'Failed to update account. Please try again.',
//           [{ text: 'OK' }]
//         );
//         throw plaidError;
//       }
      
//       if (error) {
//         const plaidError: PlaidError = {
//           errorType: 'UPDATE_ERROR',
//           errorCode: 'UPDATE_FAILED',
//           errorMessage: error.message,
//         };
//         setError(plaidError);
//         showToast('error', error.message);
        
//         Alert.alert(
//           'Error',
//           error.message || 'Failed to update account. Please try again.',
//           [{ text: 'OK' }]
//         );
//         throw plaidError;
//       }
//     } catch (err: any) {
//       const plaidError: PlaidError = {
//         errorType: 'UPDATE_ERROR',
//         errorCode: 'UPDATE_FAILED',
//         errorMessage: err.message,
//       };
//       setError(plaidError);
//       showToast('error', err.message);
      
//       Alert.alert(
//         'Error',
//         err.message || 'Failed to update account. Please try again.',
//         [{ text: 'OK' }]
//       );
//       throw plaidError;
//     }
//   }, [updateAccountApiCall, showToast]);

//   const refreshAccountData = useCallback(async (accountId: string) => {
//     try {
//       setError(null);
//       const { response, error } = await refreshAccountApiCall<{ accountId: string }, any>({ accountId });
      
//       if (response?.success) {
//         Alert.alert(
//           'Success',
//           'Account data refreshed successfully.',
//           [{ text: 'OK' }]
//         );
//       } else if (response?.message) {
//         const plaidError: PlaidError = {
//           errorType: 'REFRESH_ERROR',
//           errorCode: 'REFRESH_FAILED',
//           errorMessage: response.message,
//         };
//         setError(plaidError);
//         showToast('error', response.message);
        
//         Alert.alert(
//           'Error',
//           response.message || 'Failed to refresh account data. Please try again.',
//           [{ text: 'OK' }]
//         );
//         throw plaidError;
//       }
      
//       if (error) {
//         const plaidError: PlaidError = {
//           errorType: 'REFRESH_ERROR',
//           errorCode: 'REFRESH_FAILED',
//           errorMessage: error.message,
//         };
//         setError(plaidError);
//         showToast('error', error.message);
        
//         Alert.alert(
//           'Error',
//           error.message || 'Failed to refresh account data. Please try again.',
//           [{ text: 'OK' }]
//         );
//         throw plaidError;
//       }
//     } catch (err: any) {
//       const plaidError: PlaidError = {
//         errorType: 'REFRESH_ERROR',
//         errorCode: 'REFRESH_FAILED',
//         errorMessage: err.message,
//       };
//       setError(plaidError);
//       showToast('error', err.message);
      
//       Alert.alert(
//         'Error',
//         err.message || 'Failed to refresh account data. Please try again.',
//         [{ text: 'OK' }]
//       );
//       throw plaidError;
//     }
//   }, [refreshAccountApiCall, showToast]);

//   return {
//     isLoading: isDisconnecting || isUpdating || isRefreshing,
//     error,
//     disconnectAccount,
//     updateAccountSettings,
//     refreshAccountData,
//   };
// };

// export const useTransactionController = () => {
//   const [error, setError] = useState<PlaidError | null>(null);
  
//   const { loading: isLoading, makeApiCall } = useApi({
//     url: '/plaid/transactions',
//     method: 'GET',
//   });
//   const { showToast } = useToast();

//   const fetchTransactions = useCallback(async (
//     accountId: string,
//     startDate?: string,
//     endDate?: string,
//     page: number = 1,
//     limit: number = 50
//   ) => {
//     try {
//       setError(null);
//       const params = {
//         accountId,
//         page,
//         limit,
//         ...(startDate && { startDate }),
//         ...(endDate && { endDate }),
//       };
      
//       const { response, error } = await makeApiCall<typeof params, any>(params);
      
//       if (response?.success) {
//         return response;
//       } else if (response?.message) {
//         const plaidError: PlaidError = {
//           errorType: 'TRANSACTION_ERROR',
//           errorCode: 'FETCH_FAILED',
//           errorMessage: response.message,
//         };
//         setError(plaidError);
//         showToast('error', response.message);
//         throw plaidError;
//       }
      
//       if (error) {
//         const plaidError: PlaidError = {
//           errorType: 'TRANSACTION_ERROR',
//           errorCode: 'FETCH_FAILED',
//           errorMessage: error.message,
//         };
//         setError(plaidError);
//         showToast('error', error.message);
//         throw plaidError;
//       }
//     } catch (err: any) {
//       const plaidError: PlaidError = {
//         errorType: 'TRANSACTION_ERROR',
//         errorCode: 'FETCH_FAILED',
//         errorMessage: err.message,
//       };
//       setError(plaidError);
//       showToast('error', err.message);
//       throw plaidError;
//     }
//   }, [makeApiCall, showToast]);

//   const categorizeTransaction = useCallback(async (
//     transactionId: string,
//     category: string
//   ) => {
//     // This would typically call your backend API to update transaction category
//     // For now, we'll just show a success message
//     Alert.alert(
//       'Success',
//       'Transaction category updated successfully.',
//       [{ text: 'OK' }]
//     );
//   }, []);

//   return {
//     isLoading,
//     error,
//     fetchTransactions,
//     categorizeTransaction,
//   };
// };

// export const useBalanceController = () => {
//   const [error, setError] = useState<PlaidError | null>(null);
  
//   const { loading: isLoading, makeApiCall } = useApi({
//     url: '/plaid/balances',
//     method: 'GET',
//   });
//   const { showToast } = useToast();

//   const fetchBalances = useCallback(async () => {
//     try {
//       setError(null);
//       const { response, error } = await makeApiCall<undefined, any>();
      
//       if (response?.success) {
//         return response;
//       } else if (response?.message) {
//         const plaidError: PlaidError = {
//           errorType: 'BALANCE_ERROR',
//           errorCode: 'FETCH_FAILED',
//           errorMessage: response.message,
//         };
//         setError(plaidError);
//         showToast('error', response.message);
//         throw plaidError;
//       }
      
//       if (error) {
//         const plaidError: PlaidError = {
//           errorType: 'BALANCE_ERROR',
//           errorCode: 'FETCH_FAILED',
//           errorMessage: error.message,
//         };
//         setError(plaidError);
//         showToast('error', error.message);
//         throw plaidError;
//       }
//     } catch (err: any) {
//       const plaidError: PlaidError = {
//         errorType: 'BALANCE_ERROR',
//         errorCode: 'FETCH_FAILED',
//         errorMessage: err.message,
//       };
//       setError(plaidError);
//       showToast('error', err.message);
//       throw plaidError;
//     }
//   }, [makeApiCall, showToast]);

//   const calculateTotalBalance = useCallback((balances: AccountBalance[]) => {
//     return balances.reduce((total, balance) => {
//       return total + (balance.current || 0);
//     }, 0);
//   }, []);

//   const calculateAvailableBalance = useCallback((balances: AccountBalance[]) => {
//     return balances.reduce((total, balance) => {
//       return total + (balance.available || balance.current || 0);
//     }, 0);
//   }, []);

//   return {
//     isLoading,
//     error,
//     fetchBalances,
//     calculateTotalBalance,
//     calculateAvailableBalance,
//   };
// };

// export const usePlaidController = () => {
//   const linkController = usePlaidLinkController();
//   const accountController = useBankAccountController();
//   const transactionController = useTransactionController();
//   const balanceController = useBalanceController();

//   const handlePlaidLinkSuccess = useCallback(async (
//     publicToken: string,
//     metadata: any
//   ) => {
//     try {
//       const exchangeData: PlaidExchangeTokenRequest = {
//         public_token: publicToken,
//         institution_id: metadata.institution?.institution_id || '',
//         accounts: metadata.accounts.map((account: any) => ({
//           account_id: account.id,
//           account_name: account.name,
//           account_type: account.type,
//           account_subtype: account.subtype,
//           mask: account.mask || '****',
//         })),
//       };

//       await linkController.exchangePublicToken(exchangeData);
//     } catch (error) {
//       console.error('Error handling Plaid Link success:', error);
//     }
//   }, [linkController]);

//   const handlePlaidLinkExit = useCallback((error: any, metadata: any) => {
//     if (error) {
//       console.error('Plaid Link exited with error:', error);
//       Alert.alert(
//         'Connection Error',
//         error.display_message || error.error_message || 'Failed to connect bank account.',
//         [{ text: 'OK' }]
//       );
//     }
//   }, []);

//   const openPlaidLink = useCallback(async () => {
//     await linkController.openPlaidLink(handlePlaidLinkSuccess, handlePlaidLinkExit);
//   }, [linkController, handlePlaidLinkSuccess, handlePlaidLinkExit]);

//   return {
//     // Link functionality
//     createLinkToken: linkController.createLinkToken,
//     openPlaidLink,
//     exchangePublicToken: linkController.exchangePublicToken,
//     handlePlaidLinkSuccess,
//     handlePlaidLinkExit,

//     // Account management
//     disconnectAccount: accountController.disconnectAccount,
//     updateAccountSettings: accountController.updateAccountSettings,
//     refreshAccountData: accountController.refreshAccountData,

//     // Transaction management
//     fetchTransactions: transactionController.fetchTransactions,
//     categorizeTransaction: transactionController.categorizeTransaction,

//     // Balance management
//     fetchBalances: balanceController.fetchBalances,
//     calculateTotalBalance: balanceController.calculateTotalBalance,
//     calculateAvailableBalance: balanceController.calculateAvailableBalance,

//     // Loading states
//     isLoading: linkController.isLoading ||
//       accountController.isLoading ||
//       transactionController.isLoading ||
//       balanceController.isLoading,

//     // Error states
//     error: linkController.error ||
//       accountController.error ||
//       transactionController.error ||
//       balanceController.error,
//   };
// };

// export default {
//   usePlaidLinkController,
//   useBankAccountController,
//   useTransactionController,
//   useBalanceController,
//   usePlaidController,
// };
