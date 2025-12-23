// Bank Account Types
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
  handleReconnect?: (itemId: string, institutionId: string, institutionName: string) => Promise<void>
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

export interface PlaidAccount {
  accountId: string;
  name: string;
  type: string;
  subtype: string;
  mask: string;
  isActive: boolean;
  _id: string;
}

// Balance Types
export interface AccountBalance {
  accountId: string;
  current: number;
  available?: number;
  limit?: number;
  isoCurrencyCode?: string;
  unofficialCurrencyCode?: string;
  lastUpdatedDatetime: string;
}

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

// Import SyncStatus from syncTypes
import { SyncStatus, SyncProgress, PlaidError } from './syncTypes'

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

// Statistics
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


