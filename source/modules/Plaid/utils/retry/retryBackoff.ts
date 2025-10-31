/**
 * Retry with Exponential Backoff
 */

import { RetryConfig, RetryResult } from './retryTypes';
import { DEFAULT_RETRY_CONFIG, sleep } from './retryConfig';
import { calculateDelay } from './retryDelayCalculator';

/**
 * Retry a function with exponential backoff
 */
export const retryWithBackoff = async <T>(
  fn: () => Promise<T>,
  config: Partial<RetryConfig> = {},
): Promise<RetryResult<T>> => {
  const finalConfig = {...DEFAULT_RETRY_CONFIG, ...config};
  const startTime = Date.now();

  let lastError: string = '';
  let attemptsMade = 0;

  for (let attempt = 1; attempt <= finalConfig.maxAttempts; attempt++) {
    attemptsMade = attempt;

    try {
      const result = await fn();
      const totalTimeMs = Date.now() - startTime;

      return {
        success: true,
        data: result,
        attemptsMade,
        totalTimeMs,
      };
    } catch (error: any) {
      lastError = error.message || 'Unknown error';

      // If this is the last attempt, don't delay
      if (attempt === finalConfig.maxAttempts) {
        break;
      }

      // Calculate and wait for next retry
      const delay = calculateDelay(attempt, finalConfig);
      await sleep(delay);
    }
  }

  // All attempts failed
  const totalTimeMs = Date.now() - startTime;

  return {
    success: false,
    error: lastError,
    attemptsMade,
    totalTimeMs,
  };
};


