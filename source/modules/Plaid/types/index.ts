/**
 * @file Plaid Types Barrel Export
 * @deprecated The types have been split into smaller, more maintainable files.
 * Please import the specific types you need from the individual files:
 * - commonTypes.ts - Common/shared types
 * - plaidLinkTypes.ts - Plaid Link SDK types
 * - accountTypes.ts - Bank account types
 * - transactionTypes.ts - Transaction types
 * - syncTypes.ts - Sync, progress, and webhook types
 * - reconnectionTypes.ts - Reconnection and token refresh types
 * - apiResponseTypes.ts - API response types
 * - componentTypes.ts - Component props types
 * 
 * This file is kept for backward compatibility and re-exports all types.
 */

// Common Types
export * from './commonTypes'

// Plaid Link Types
export * from './plaidLinkTypes'

// Account Types
export * from './accountTypes'

// Transaction Types
export * from './transactionTypes'

// Sync Types
export * from './syncTypes'

// Reconnection Types
export * from './reconnectionTypes'

// API Response Types
export * from './apiResponseTypes'

// Component Types
export * from './componentTypes'
