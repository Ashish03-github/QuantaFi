// Transaction Types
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


