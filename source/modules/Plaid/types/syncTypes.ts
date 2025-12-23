import { PlaidError } from './commonTypes'

// Sync Status and Progress
export type SyncStatus = 'idle' | 'syncing' | 'success' | 'error' | 'pending';

export interface SyncState {
  status: SyncStatus;
  progress?: number; // 0-100
  message?: string;
  lastSyncTime?: string;
  nextSyncTime?: string;
  error?: PlaidError;
  syncDuration?: number; // milliseconds
}

export interface SyncProgress {
  itemId: string;
  accountId?: string;
  status: SyncStatus;
  currentStep: string;
  totalSteps: number;
  currentStepNumber: number;
  percentage: number;
  startTime: string;
  estimatedCompletion?: string;
  transactionsProcessed?: number;
  transactionsTotal?: number;
}

export interface ManualSyncRequest {
  itemId?: string;
  accountId?: string;
  forceRefresh?: boolean;
}

export interface ManualSyncResponse {
  success: boolean;
  message: string;
  syncedAccounts: number;
  newTransactions: number;
  syncDuration: number;
  timestamp: string;
}

// Sync Transactions API
export interface SyncTransactionsPayload {
  itemId: string;
  startDate: string; // ISO format date string (e.g. "2020-01-01")
  endDate: string;   // ISO format date string (e.g. "2025-12-31")
}

export interface SyncTransactionsResponse {
  success: boolean;
  message: string;
  count: number;
}

// Historical Import
export interface ImportProgress {
  status: 'idle' | 'importing' | 'completed' | 'cancelled' | 'error';
  percentage: number; // 0-100
  currentBatch: number;
  totalBatches: number;
  transactionsImported: number;
  transactionsTotal: number;
  startTime: string;
  estimatedTimeRemaining?: number; // seconds
  currentDate?: string; // Current date being processed
  errorCount: number;
  duplicatesFound: number;
}

export interface HistoricalImportRequest {
  itemId: string;
  startDate: string; // ISO date
  endDate: string; // ISO date
  accountIds?: string[]; // Optional: specific accounts to import
}

export interface HistoricalImportResponse {
  success: boolean;
  message: string;
  importId: string;
  transactionsImported: number;
  dateRange: {
    start: string;
    end: string;
  };
  duration: number;
}

// Real-time Sync
export interface RealtimeSyncConfig {
  enabled: boolean;
  intervalSeconds: number;
  autoSyncOnAppForeground: boolean;
  autoSyncOnNetworkReconnect: boolean;
  notifyOnNewTransactions: boolean;
}

export interface RealtimeSyncEvent {
  eventType: 'sync_started' | 'sync_completed' | 'sync_failed' | 'new_transactions' | 'balance_updated';
  itemId: string;
  accountId?: string;
  data?: any;
  timestamp: string;
}

// Webhook Events
export type WebhookType =
  | 'ITEM_LOGIN_REQUIRED'
  | 'TRANSACTIONS_REMOVED'
  | 'ERROR'
  | 'PENDING_EXPIRATION'
  | 'USER_PERMISSION_REVOKED'
  | 'WEBHOOK_UPDATE_ACKNOWLEDGED'
  | 'SYNC_UPDATES_AVAILABLE'
  | 'DEFAULT_UPDATE';

export interface WebhookPayload {
  webhook_type: WebhookType;
  webhook_code: string;
  item_id: string;
  error?: PlaidError;
  new_transactions?: number;
  removed_transactions?: string[];
  timestamp: string;
}

export interface WebhookProcessingResult {
  processed: boolean;
  action: 'reconnect' | 'sync' | 'notify' | 'update' | 'none';
  message: string;
  itemsAffected: string[];
}

// Statistics
export interface SyncStatistics {
  totalSyncs: number;
  successfulSyncs: number;
  failedSyncs: number;
  averageSyncDuration: number;
  lastSuccessfulSync?: string;
  successRate: number;
}

export interface ImportStatistics {
  totalImports: number;
  transactionsImported: number;
  duplicatesDetected: number;
  dateRangeStart: string;
  dateRangeEnd: string;
  averageImportDuration: number;
}

export type { PlaidError }


