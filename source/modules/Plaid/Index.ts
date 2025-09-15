// Plaid Module - Complete Integration
// This module provides a comprehensive Plaid integration for bank account connectivity

// Export all types
export * from './types';

// Export all services
export * from './services';
export { default as PlaidService } from './services';

// Export all hooks
export * from './hooks';

// Export all components
export * from './components';
export { default as PlaidLinkComponent } from './components/PlaidLinkComponent';

// Export all controllers
export * from './controllers';

// Export all screens
export * from './screens/index';

// Main Plaid integration hook
export { usePlaidController as usePlaid } from './controllers';

// Default export for easy importing
// export default {
//   // Services
//   PlaidService,
  
//   // Hooks
//   usePlaidLink,
//   useBankAccounts,
//   useTransactions,
//   useAccountBalances,
//   usePlaidConnection,
//   useTotalBalance,
//   useAccountById,
  
//   // Components
//   PlaidLinkButton,
//   BankAccountCard,
//   BankAccountList,
//   ConnectionStatus,
  
//   // Controllers
//   usePlaidLinkController,
//   useBankAccountController,
//   useTransactionController,
//   useBalanceController,
//   usePlaidController,
  
//   // Screens
//   BankAccountsScreen,
//   PlaidLinkScreen,
//   AccountDetailsScreen,
  
//   // Main hook
//   usePlaid,
// };
