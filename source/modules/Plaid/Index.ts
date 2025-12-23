// Plaid Module - Complete Integration
// This module provides a comprehensive Plaid integration for bank account connectivity

// Export all types
export * from './types';

// Export all utilities
export * from './utils';

// Export all hooks
export * from './hooks';

// Export all components
export * from './components';
export { default as PlaidLinkComponent } from './components/PlaidLinkComponent';

// Export all controllers
export * from './controllers';

// Export all screens
export * from './screens/index';

// Export services
export { default as PlaidWebhookHandler } from './services/webhookHandler';

// Main Plaid integration hook
export { usePlaidLinkController as usePlaid } from './controllers';

