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
  accounts: InstitutionAccount[];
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
