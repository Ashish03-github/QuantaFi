/**
 * Retry Delay Calculator
 * Implements exponential backoff with optional jitter
 */

import { RetryConfig } from './retryTypes';
import { DEFAULT_RETRY_CONFIG } from './retryConfig';

/**
 * Calculate delay with exponential backoff
 */
export const calculateDelay = (
  attemptNumber: number,
  config: RetryConfig = DEFAULT_RETRY_CONFIG,
): number => {
  const exponentialDelay =
    config.initialDelay * Math.pow(config.backoffMultiplier, attemptNumber - 1);

  let delay = Math.min(exponentialDelay, config.maxDelay);

  // Add jitter to prevent thundering herd problem
  if (config.jitterEnabled) {
    const jitter = Math.random() * 0.3 * delay; // 0-30% jitter
    delay = delay + jitter;
  }

  return Math.floor(delay);
};

/**
 * Calculate next retry time
 */
export const calculateNextRetryTime = (
  attemptNumber: number,
  config: RetryConfig = DEFAULT_RETRY_CONFIG,
): number => {
  const delay = calculateDelay(attemptNumber, config);
  return Date.now() + delay;
};


