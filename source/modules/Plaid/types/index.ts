export interface IconProps {
  testID?: string;
  color?: string;
  size?: number,
  iconName?: string;
}

// Plaid Link SDK Types

export interface PlaidLinkComponentProps {
  onSuccess?: (publicToken: string, metadata: any) => void;
  onExit?: (error: any, metadata: any) => void;
  onEvent?: (event: any) => void;
  children?: React.ReactNode;
  disabled?: boolean;
  style?: any;
}
export interface PlaidLinkConfiguration {
  token: string;
  onSuccess: (publicToken: string, metadata: PlaidLinkMetadata) => void;
  onExit?: (error: PlaidLinkError | null, metadata: PlaidLinkMetadata) => void;
  onEvent?: (event: PlaidLinkEvent) => void;
}

export interface PlaidLinkMetadata {
  institution?: {
    name: string;
    institution_id: string;
  };
  accounts: Array<{
    id: string;
    name: string;
    type: string;
    subtype: string;
  }>;
  link_session_id: string;
  public_token?: string;
}

export interface PlaidLinkError {
  error_type: string;
  error_code: string;
  error_message: string;
  display_message?: string;
}

export interface PlaidLinkEvent {
  event_name: string;
  metadata: PlaidLinkMetadata;
}

// Custom Types for our app
export interface BankAccount {
  id: string;
  accountId: string;
  name: string;
  type: string;
  subtype: string;
  institutionName: string;
  institutionId: string;
  mask: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface InstitutionAccount {
  accountId: string;
  name: string;
  type: string;
  subtype: string;
  mask: string;
  isActive: boolean;
  _id: string;
}

export interface InstitutionConnection {
  itemId: string;
  institutionName: string;
  institutionId: string;
  accounts: InstitutionAccount[];
  status: "connected" | "disconnected" | "error" | string;
  lastSyncAt: string;
}


export interface Institution {
  id: string;
  name: string;
  logo?: string;
  primaryColor?: string;
  url?: string;
  products: string[];
  countryCodes: string[];
  routingNumbers?: string[];
}

export interface PlaidLinkTokenResponse {
  success: boolean;
  message?: string;
  link_token: string;
  expiration: string;
  request_id: string;
}

export interface PlaidExchangeTokenRequest {
  public_token: string;
  institution_id: string;
  accounts: Array<{
    account_id: string;
    account_name: string;
    account_type: string;
    account_subtype: string;
    mask: string;
  }>;
}

export interface PlaidExchangeTokenResponse {
  success: boolean;
  message: string;
  bankAccounts: BankAccount[];
  accessToken?: string;
}

export interface PlaidAccountsResponse {
  success: boolean;
  accounts: BankAccount[];
  totalCount: number;
}

export interface PlaidTransactionsResponse {
  success: boolean;
  transactions: Transaction[];
  totalCount: number;
  hasMore: boolean;
}

// export interface Transaction {
//   id: string;
//   accountId: string;
//   amount: number;
//   date: string;
//   name: string;
//   merchantName?: string;
//   category?: string[];
//   subcategory?: string[];
//   pending: boolean;
//   transactionType: 'debit' | 'credit';
//   isoCurrencyCode?: string;
//   unofficialCurrencyCode?: string;
// }

export interface PlaidBalanceResponse {
  success: boolean;
  balances: AccountBalance[];
}

export interface AccountBalance {
  accountId: string;
  current: number;
  available?: number;
  limit?: number;
  isoCurrencyCode?: string;
  unofficialCurrencyCode?: string;
  lastUpdatedDatetime: string;
}

// Error Types
export interface PlaidError {
  errorType: string;
  errorCode: string;
  errorMessage: string;
  displayMessage?: string;
  requestId?: string;
}

// Hook Types
export interface UsePlaidLinkOptions {
  onSuccess?: (publicToken: string, metadata: PlaidLinkMetadata) => void;
  onExit?: (error: PlaidLinkError | null, metadata: PlaidLinkMetadata) => void;
  onEvent?: (event: PlaidLinkEvent) => void;
}

export interface UsePlaidLinkReturn {
  ready: boolean;
  error: PlaidError | null;
  linkToken: string | null;
  handleSuccess: (success: any) => void;
  handleExit: (linkExit: any) => void;
  handleEvent: (event: any) => void;
  initializeLinkToken: () => Promise<void>;
}

export interface PlaidLinkButtonProps {
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
  title?: string;
  style?: any;
}

export interface BankAccountCardProps {
  account: BankAccount;
  onPress?: () => void;
  onDelete?: () => void;
  showActions?: boolean;
}

export interface InstitutionSelectorProps {
  institutions: Institution[];
  onSelect: (institution: Institution) => void;
  loading?: boolean;
}

// State Types
export interface PlaidState {
  linkToken: string | null;
  linkTokenExpiration: string | null;
  bankAccounts: BankAccount[];
  selectedAccount: BankAccount | null;
  isLoading: boolean;
  error: PlaidError | null;
  isConnected: boolean;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  totalCount: number;
  hasMore: boolean;
  page: number;
  limit: number;
}

// Get Accounts API Response
export interface PlaidLinkedAccountsResponse {
  success: boolean;
  accounts: InstitutionConnection[];
}

// export interface InstitutionAccount {
//   itemId: string;
//   institutionName: string;
//   institutionId: string;
//   accounts: PlaidAccount[];
//   status: 'active' | 'disconnected' | string;
//   lastSyncAt: string;
// }

export interface PlaidAccount {
  accountId: string;
  name: string;
  type: string;
  subtype: string;
  mask: string;
  isActive: boolean;
  _id: string;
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

// Get Transactions
export interface TransactionsResponse {
  count: number;
  success: boolean;
  transactions: Transaction[];
}

export interface Transaction {
  transactionId: string;
  accountId: string;
  amount: number;
  date: string; // ISO date string
  name: string;
  merchantName: string | null;
  category: string | null;
  subcategory: string[];
  pending: boolean;
  paymentChannel: "online" | "in store" | "other" | string;
  location: TransactionLocation;
  personalFinanceCategory: PersonalFinanceCategory;
  isExpense: boolean;
  isIncome: boolean;
  formattedAmount: string;
  categoryString: string;
}

export interface TransactionLocation {
  address: string | null;
  city: string | null;
  region: string | null;
  postalCode: string | null;
  country: string | null;
  lat: number | null;
  lon: number | null;
}

export interface PersonalFinanceCategory {
  primary: string;
  detailed: string;
}

// ============================================
// NEW TYPES FOR ENHANCED PLAID FEATURES
// ============================================

// Account Preferences and Visibility
export interface AccountPreferences {
  accountId: string;
  isVisible: boolean;
  customName?: string;
  notificationsEnabled: boolean;
  syncEnabled: boolean;
  colorCode?: string;
  icon?: string;
  notes?: string;
  lastModified: string;
}

export interface AccountVisibilityState {
  [accountId: string]: boolean;
}

// Balance Information
export interface ExtendedAccountBalance extends AccountBalance {
  accountName: string;
  accountType: string;
  accountSubtype: string;
  institutionName: string;
  mask: string;
  colorCode?: string;
}

export interface BalanceUpdate {
  accountId: string;
  current: number;
  available?: number;
  limit?: number;
  lastUpdated: string;
  syncStatus: SyncStatus;
}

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

// Duplicate Detection
export interface DuplicateTransaction {
  transaction1Id: string;
  transaction2Id: string;
  similarityScore: number; // 0-100
  matchType: 'exact' | 'high' | 'medium' | 'low';
  matchReasons: string[];
  status: 'pending' | 'confirmed' | 'dismissed' | 'merged';
  reviewedAt?: string;
  reviewedBy?: string;
}

export interface DuplicateDetectionResult {
  duplicatesFound: number;
  highConfidence: number;
  mediumConfidence: number;
  lowConfidence: number;
  duplicates: DuplicateTransaction[];
}

export interface MergeDuplicatesRequest {
  primaryTransactionId: string;
  duplicateTransactionIds: string[];
  mergeStrategy: 'keep_primary' | 'keep_latest' | 'merge_data';
}

export interface MergeDuplicatesResponse {
  success: boolean;
  message: string;
  mergedCount: number;
  remainingTransactionId: string;
}

// Reconnection
export interface ReconnectionRequired {
  itemId: string;
  institutionId: string;
  institutionName: string;
  reason: 'expired_token' | 'changed_credentials' | 'bank_maintenance' | 'security_update' | 'unknown';
  requiredAt: string;
  attemptCount: number;
  lastAttemptAt?: string;
  canAutoRetry: boolean;
}

export interface ReconnectionState {
  isRequired: boolean;
  itemId?: string;
  reason?: string;
  attemptCount: number;
  nextRetryAt?: string;
  maxAttemptsReached: boolean;
}

export interface UpdateTokenRequest {
  itemId: string;
  institutionId: string;
}

export interface UpdateTokenResponse {
  success: boolean;
  update_token: string;
  expiration: string;
  request_id: string;
}

export interface ReconnectionResult {
  success: boolean;
  message: string;
  newItemId?: string;
  reconnectedAt: string;
  accountsRestored: number;
  transactionsPreserved: boolean;
}

// Token Refresh
export interface TokenRefreshState {
  isRefreshing: boolean;
  lastRefresh?: string;
  nextRefresh?: string;
  failureCount: number;
  lastError?: string;
}

export interface TokenRefreshResult {
  success: boolean;
  refreshedAt: string;
  expiresAt: string;
  requiresUserAction: boolean;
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

// Component Props
export interface ReconnectBannerProps {
  itemId: string;
  institutionName: string;
  reason: string;
  onReconnect: () => void;
  onDismiss: () => void;
  canDismiss?: boolean;
}

export interface ImportProgressBottomSheetProps {
  visible: boolean;
  progress: ImportProgress;
  onCancel?: () => void;
  onComplete?: () => void;
  onClose: () => void;
}

export interface DuplicateConfirmationBottomSheetProps {
  visible: boolean;
  duplicate: DuplicateTransaction;
  transaction1: Transaction;
  transaction2: Transaction;
  onKeepBoth: () => void;
  onMerge: (primaryId: string) => void;
  onDismiss: () => void;
  onClose: () => void;
}

export interface SyncStatusIndicatorProps {
  status: SyncStatus;
  lastSyncTime?: string;
  syncDuration?: number;
  onSync?: () => void;
  isLoading?: boolean;
  error?: string;
  size?: 'small' | 'medium' | 'large';
}

// Extended Types
export interface ExtendedInstitutionAccount extends InstitutionAccount {
  currentBalance?: number;
  availableBalance?: number;
  isVisible?: boolean;
  lastSyncAt?: string;
  syncStatus?: SyncStatus;
  colorCode?: string;
  preferences?: AccountPreferences;
}

export interface ExtendedInstitutionConnection extends InstitutionConnection {
  requiresReconnection: boolean;
  reconnectionReason?: string;
  totalBalance?: number;
  syncProgress?: SyncProgress;
  lastError?: PlaidError;
  accountCount: number;
  visibleAccountCount: number;
}

// Statistics and Metrics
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

export interface AccountStatistics {
  totalAccounts: number;
  activeAccounts: number;
  disconnectedAccounts: number;
  totalBalance: number;
  accountsByType: {
    checking: number;
    savings: number;
    credit: number;
    investment: number;
    other: number;
  };
}