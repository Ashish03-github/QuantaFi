/**
 * API Service Types
 * Shared types for all API services
 */

// Base API Response format
export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
}

// Error response
export interface ApiError {
  success: false;
  message: string;
  error?: unknown;
  statusCode?: number;
}

// Retry configuration
export interface RetryConfig {
  maxAttempts: number;
  initialDelay: number;
  maxDelay: number;
  backoffMultiplier: number;
  jitterEnabled: boolean;
}

// Retry result
export interface RetryResult<T> {
  success: boolean;
  data?: T;
  error?: string;
  attemptsMade: number;
}

// =============================================================================
// INCOME API TYPES
// =============================================================================

export interface Income {
  _id: string;
  userId: string;
  source: string;
  amount: number;
  frequency: 'one-time' | 'weekly' | 'bi-weekly' | 'monthly' | 'yearly';
  category: string;
  description?: string;
  date: string;
  isConfirmed: boolean;
  isRecurring: boolean;
  linkedAccountId?: string;
  transactionId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateIncomeRequest {
  source: string;
  amount: number;
  frequency: Income['frequency'];
  category: string;
  description?: string;
  date: string;
  isRecurring?: boolean;
  linkedAccountId?: string;
}

export interface UpdateIncomeRequest extends Partial<CreateIncomeRequest> {
  isConfirmed?: boolean;
}

export interface IncomeListResponse extends ApiResponse<Income[]> {
  totalCount?: number;
  page?: number;
  limit?: number;
}

export interface MonthlyIncomeResponse extends ApiResponse<{
  month: string;
  year: number;
  totalIncome: number;
  breakdown: Array<{
    category: string;
    amount: number;
    percentage: number;
  }>;
  trends: Array<{
    month: string;
    amount: number;
  }>;
}> {}

export interface PendingIncomeReviewResponse extends ApiResponse<{
  pendingItems: Array<{
    _id: string;
    transactionId: string;
    source: string;
    amount: number;
    date: string;
    suggestedCategory: string;
    confidence: number;
  }>;
  totalPending: number;
}> {}

export interface IncomeDetectionResponse extends ApiResponse<{
  detected: Array<{
    transactionId: string;
    source: string;
    amount: number;
    date: string;
    confidence: number;
    suggestedCategory: string;
  }>;
}> {}

// =============================================================================
// CATEGORIZATION RULES API TYPES
// =============================================================================

export interface CategorizationRule {
  _id: string;
  userId: string;
  name: string;
  conditions: RuleCondition[];
  categoryId: string;
  categoryName: string;
  subcategoryId?: string;
  subcategoryName?: string;
  priority: number;
  isActive: boolean;
  matchCount: number;
  lastMatchedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface RuleCondition {
  field: 'merchantName' | 'description' | 'amount' | 'accountId';
  operator: 'contains' | 'equals' | 'startsWith' | 'endsWith' | 'greaterThan' | 'lessThan' | 'between';
  value: string | number;
  valueEnd?: number; // For 'between' operator
  caseSensitive?: boolean;
}

export interface CreateRuleRequest {
  name: string;
  conditions: RuleCondition[];
  categoryId: string;
  categoryName: string;
  subcategoryId?: string;
  subcategoryName?: string;
  priority?: number;
  isActive?: boolean;
}

export interface UpdateRuleRequest extends Partial<CreateRuleRequest> {}

export interface RuleSuggestion {
  suggestedName: string;
  conditions: RuleCondition[];
  categoryId: string;
  categoryName: string;
  confidence: number;
  basedOnTransactions: number;
}

export interface RuleSuggestionsResponse extends ApiResponse<{
  suggestions: RuleSuggestion[];
}> {}

export interface RuleTestRequest {
  conditions: RuleCondition[];
  limit?: number;
}

export interface RuleTestResponse extends ApiResponse<{
  matchedTransactions: Array<{
    transactionId: string;
    merchantName: string;
    description: string;
    amount: number;
    date: string;
  }>;
  totalMatches: number;
}> {}

export interface ApplyRuleResponse extends ApiResponse<{
  appliedCount: number;
  transactions: string[];
}> {}

// =============================================================================
// DEBT MILESTONES API TYPES
// =============================================================================

export interface DebtMilestone {
  _id: string;
  debtId: string;
  userId: string;
  name: string;
  description?: string;
  targetAmount: number;
  targetPercentage: number;
  achievedAt?: string;
  isAchieved: boolean;
  celebrationType: 'badge' | 'notification' | 'confetti' | 'all';
  createdAt: string;
  updatedAt: string;
}

export interface CreateMilestoneRequest {
  name: string;
  description?: string;
  targetAmount?: number;
  targetPercentage?: number;
  celebrationType?: DebtMilestone['celebrationType'];
}

export interface UpdateMilestoneRequest extends Partial<CreateMilestoneRequest> {}

export interface MilestoneSuggestion {
  name: string;
  description: string;
  targetPercentage: number;
  targetAmount: number;
  estimatedAchieveDate: string;
}

export interface MilestoneSuggestionsResponse extends ApiResponse<{
  suggestions: MilestoneSuggestion[];
  currentProgress: {
    totalDebt: number;
    paidOff: number;
    percentagePaid: number;
  };
}> {}

// =============================================================================
// BILL CALENDAR API TYPES
// =============================================================================

export interface CalendarBill {
  _id: string;
  name: string;
  amount: number;
  dueDate: string;
  status: 'pending' | 'paid' | 'overdue' | 'upcoming';
  category: string;
  recurrence: string;
  isAutoPay: boolean;
}

export interface MonthlyCalendarResponse extends ApiResponse<{
  month: string;
  year: number;
  bills: CalendarBill[];
  summary: {
    totalDue: number;
    totalPaid: number;
    totalPending: number;
    billCount: number;
  };
  dailyBreakdown: Array<{
    date: string;
    bills: CalendarBill[];
    totalAmount: number;
  }>;
}> {}

export interface WeeklyCalendarResponse extends ApiResponse<{
  weekStart: string;
  weekEnd: string;
  bills: CalendarBill[];
  dailyBreakdown: Array<{
    date: string;
    dayOfWeek: string;
    bills: CalendarBill[];
    totalAmount: number;
  }>;
}> {}

export interface TimelineResponse extends ApiResponse<{
  timeline: Array<{
    date: string;
    bills: CalendarBill[];
    cumulativeAmount: number;
  }>;
  upcomingTotal: number;
  nextDueDate: string;
}> {}

// =============================================================================
// ML PREDICTION API TYPES
// =============================================================================

export interface TransactionSuggestion {
  transactionId: string;
  suggestedCategory: {
    categoryId: string;
    categoryName: string;
    confidence: number;
  };
  alternativeCategories: Array<{
    categoryId: string;
    categoryName: string;
    confidence: number;
  }>;
  suggestedRule?: {
    name: string;
    conditions: RuleCondition[];
  };
  basedOn: 'ml_model' | 'user_history' | 'similar_transactions' | 'rule_match';
}

export interface TransactionSuggestionResponse extends ApiResponse<TransactionSuggestion> {}

export interface CategoryFeedbackRequest {
  selectedCategoryId: string;
  selectedCategoryName: string;
  wasCorrect: boolean;
  createRule?: boolean;
}

export interface CategoryFeedbackResponse extends ApiResponse<{
  feedbackRecorded: boolean;
  ruleCreated?: boolean;
  ruleId?: string;
  improvedConfidence?: number;
}> {}
