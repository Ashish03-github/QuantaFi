// Reconnection Types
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


