/**
 * Error Categorization Utilities
 * Categorizes errors for appropriate retry strategies
 */

import { ErrorCategory, RetryConfig } from './retryTypes';

/**
 * Categorize error for appropriate retry strategy
 */
export const categorizeError = (error: any): ErrorCategory => {
  const message = error?.message?.toLowerCase() || '';
  const code = error?.code?.toLowerCase() || '';

  // Network errors - retry with backoff
  if (
    message.includes('network') ||
    message.includes('timeout') ||
    message.includes('connection') ||
    code === 'econnrefused' ||
    code === 'etimedout'
  ) {
    return ErrorCategory.NETWORK;
  }

  // Authentication errors - may need user action
  if (
    message.includes('auth') ||
    message.includes('credential') ||
    message.includes('unauthorized') ||
    message.includes('item_login_required') ||
    code === '401'
  ) {
    return ErrorCategory.AUTHENTICATION;
  }

  // Rate limit errors - longer backoff needed
  if (
    message.includes('rate limit') ||
    message.includes('too many requests') ||
    code === '429'
  ) {
    return ErrorCategory.RATE_LIMIT;
  }

  // Server errors - retry with backoff
  if (
    message.includes('server') ||
    message.includes('500') ||
    message.includes('503') ||
    code === '500' ||
    code === '503'
  ) {
    return ErrorCategory.SERVER;
  }

  // Temporary errors - safe to retry
  if (
    message.includes('temporary') ||
    message.includes('unavailable') ||
    code === '503'
  ) {
    return ErrorCategory.TEMPORARY;
  }

  // Permanent errors - should not retry
  if (
    message.includes('not found') ||
    message.includes('deleted') ||
    message.includes('revoked') ||
    code === '404' ||
    code === '410'
  ) {
    return ErrorCategory.PERMANENT;
  }

  // Default to temporary for unknown errors
  return ErrorCategory.TEMPORARY;
};

/**
 * Determine if error should be retried
 */
export const shouldRetryError = (error: any): boolean => {
  const category = categorizeError(error);

  // Don't retry permanent errors or authentication errors
  if (
    category === ErrorCategory.PERMANENT ||
    category === ErrorCategory.AUTHENTICATION
  ) {
    return false;
  }

  return true;
};

/**
 * Get recommended retry config based on error category
 */
export const getRetryConfigForError = (error: any): Partial<RetryConfig> => {
  const category = categorizeError(error);

  switch (category) {
    case ErrorCategory.RATE_LIMIT:
      return {
        maxAttempts: 3,
        initialDelay: 5000, // 5 seconds
        maxDelay: 60000, // 1 minute
        backoffMultiplier: 3, // More aggressive backoff
      };

    case ErrorCategory.NETWORK:
      return {
        maxAttempts: 4, // More attempts for network issues
        initialDelay: 2000,
        maxDelay: 30000,
        backoffMultiplier: 2,
      };

    case ErrorCategory.SERVER:
      return {
        maxAttempts: 3,
        initialDelay: 3000,
        maxDelay: 45000,
        backoffMultiplier: 2.5,
      };

    default:
      return {
        maxAttempts: 3,
        initialDelay: 1000,
        maxDelay: 30000,
        backoffMultiplier: 2,
      };
  }
};


