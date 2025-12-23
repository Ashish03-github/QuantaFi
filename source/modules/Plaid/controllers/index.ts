/**
 * @deprecated Controllers have been migrated to hooks-based architecture.
 * 
 * The controller pattern has been replaced with custom hooks for better
 * React integration and state management.
 * 
 * Old Controller Pattern:
 * - usePlaidController
 * - useBankAccountController
 * - useTransactionController
 * - useBalanceController
 * 
 * New Hooks Pattern (use these instead):
 * - usePlaidLink (replaces usePlaidLinkController)
 * - useGetBankAccounts (replaces useBankAccountController)
 * - useGetBankTransactions (replaces useTransactionController)
 * - useAccountBalances (replaces useBalanceController)
 * - useManualSync (for sync operations)
 * - useReconnectBank (for reconnection logic)
 * - useHistoricalImport (for importing transactions)
 * - useDuplicateDetection (for duplicate detection)
 * 
 * All hooks are located in ../hooks/ directory
 */

// Re-export the Plaid Link Controller (still in use)
export { default as usePlaidLinkController } from './usePlaidLinkController';

// Re-export the Plaid Reconnect Controller (handles update mode)
export { default as usePlaidReconnectController } from './usePlaidReconnectController';

// Export hooks for backward compatibility
export {
  usePlaidLink,
  useGetBankAccounts,
  useGetBankTransactions,
  useAccountBalances,
  useManualSync,
  useReconnectBank,
  useReconnectBankAccount,
  useHistoricalImport,
  useDuplicateDetection,
  useCreatePlaidLinkToken,
  useExchangePlaidLinkToken,
//   useDisconnectBankAccount,
  useSyncTransactions,
  useTokenRefresh,
  usePlaidEvents,
  useRealtimeSync,
  useAccountPreferences,
  useAccountById,
  useTotalBalance,
} from '../hooks';
