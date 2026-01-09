import { RetryConfig, RetryResult } from './retryTypes';
import { DEFAULT_RETRY_CONFIG, sleep } from './retryConfig';
import { calculateDelay } from './retryDelayCalculator';

export const retryWithBackoff = async <T>(
  fn: () => Promise<T>,
  config: Partial<RetryConfig> = {},
): Promise<RetryResult<T>> => {
  const finalConfig = { ...DEFAULT_RETRY_CONFIG, ...config };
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

      if (attempt === finalConfig.maxAttempts) {
        break;
      }

      const delay = calculateDelay(attempt, finalConfig);
      await sleep(delay);
    }
  }

  const totalTimeMs = Date.now() - startTime;

  return {
    success: false,
    error: lastError,
    attemptsMade,
    totalTimeMs,
  };
};


