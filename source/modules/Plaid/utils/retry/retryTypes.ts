/**
 * Retry Types and Interfaces
 */

export interface RetryConfig {
  maxAttempts: number;
  initialDelay: number; // milliseconds
  maxDelay: number; // milliseconds
  backoffMultiplier: number;
  jitterEnabled: boolean;
}

export interface RetryState {
  attemptNumber: number;
  lastAttemptTime: number;
  nextRetryTime: number;
  totalRetries: number;
  successfulRetries: number;
  failedRetries: number;
  lastError?: string;
}

export interface RetryResult<T> {
  success: boolean;
  data?: T;
  error?: string;
  attemptsMade: number;
  totalTimeMs: number;
}

export enum ErrorCategory {
  NETWORK = 'network',
  AUTHENTICATION = 'authentication',
  SERVER = 'server',
  RATE_LIMIT = 'rate_limit',
  TEMPORARY = 'temporary',
  PERMANENT = 'permanent',
}


