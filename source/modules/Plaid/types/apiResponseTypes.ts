import { BankAccount, AccountBalance, InstitutionConnection } from './accountTypes'
import { Transaction } from './transactionTypes'

// API Response Types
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

export interface PlaidBalanceResponse {
  success: boolean;
  balances: AccountBalance[];
}

// Get Accounts API Response
export interface PlaidLinkedAccountsResponse {
  success: boolean;
  accounts: InstitutionConnection[];
}

// Get Transactions
export interface TransactionsResponse {
  count: number;
  success: boolean;
  transactions: Transaction[];
}

// Institution Accounts with Balances
export interface InstitutionAccountWithBalance {
  accountId: string;
  name: string;
  type: string;
  mask: string;
  subtype: string;
  pinAccount: boolean;
  balances: {
    available: number | null;
    current: number;
    limit: number | null;
    isoCurrencyCode: string | null;
    unofficialCurrencyCode: string | null;
  };
}

export interface InstitutionAccountsResponse {
  success: boolean;
  message?: string;
  lastSyncAt: string;
  accounts: InstitutionAccountWithBalance[];
}

