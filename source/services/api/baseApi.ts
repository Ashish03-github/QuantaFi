/**
 * Base API Service
 * Provides common functionality for all API services including retry logic
 */

import axios, { AxiosRequestConfig, AxiosError } from 'axios';
import { BASE_URL } from '../../theme/variables';
import { store } from '../../redux/store';
import CrashReporter from '../../utils/crashlytics/CrashReporter';
import { ApiResponse, ApiError, RetryConfig, RetryResult } from './types';

// Default retry configuration
const DEFAULT_RETRY_CONFIG: RetryConfig = {
  maxAttempts: 3,
  initialDelay: 1000,
  maxDelay: 30000,
  backoffMultiplier: 2,
  jitterEnabled: true,
};

/**
 * Sleep utility for delays
 */
const sleep = (ms: number): Promise<void> => {
  return new Promise(resolve => setTimeout(resolve, ms));
};

/**
 * Calculate delay with exponential backoff
 */
const calculateDelay = (attemptNumber: number, config: RetryConfig): number => {
  const exponentialDelay = config.initialDelay * Math.pow(config.backoffMultiplier, attemptNumber - 1);
  let delay = Math.min(exponentialDelay, config.maxDelay);

  if (config.jitterEnabled) {
    const jitter = Math.random() * 0.3 * delay;
    delay = delay + jitter;
  }

  return Math.floor(delay);
};

/**
 * Check if error is retryable
 */
const isRetryableError = (error: AxiosError): boolean => {
  // Network errors are retryable
  if (!error.response) {
    return true;
  }

  const status = error.response.status;

  // Retry on server errors (5xx) and rate limiting (429)
  if (status >= 500 || status === 429) {
    return true;
  }

  // Don't retry on client errors (4xx) except 429
  return false;
};

/**
 * Get auth token from Redux store
 */
const getAuthToken = (): string | null => {
  const state = store.getState();
  return state.loginReducer?.userDetails?.accessToken || null;
};

/**
 * Get user info for error reporting
 */
const getUserInfo = (): { userId: string; email: string } => {
  const state = store.getState();
  const user = state.loggedInUser?.user?.userProfile;
  return {
    userId: user?._id || '',
    email: user?.email || '',
  };
};

/**
 * Base API request with retry logic
 */
export async function apiRequest<T>(
  config: AxiosRequestConfig,
  retryConfig: Partial<RetryConfig> = {},
): Promise<RetryResult<T>> {
  const finalConfig: RetryConfig = { ...DEFAULT_RETRY_CONFIG, ...retryConfig };
  let lastError: Error | null = null;
  let attemptsMade = 0;

  const token = getAuthToken();
  const fullConfig: AxiosRequestConfig = {
    ...config,
    baseURL: BASE_URL,
    timeout: 10000,
    headers: {
      'Content-Type': 'application/json',
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...config.headers,
    },
  };

  for (let attempt = 1; attempt <= finalConfig.maxAttempts; attempt++) {
    attemptsMade = attempt;

    try {
      const response = await axios(fullConfig);
      return {
        success: true,
        data: response.data as T,
        attemptsMade,
      };
    } catch (error) {
      const axiosError = error as AxiosError;
      lastError = error as Error;

      // Report to Crashlytics
      const userInfo = getUserInfo();
      CrashReporter.reportApiFailure(fullConfig.url || '', axiosError, {
        url: fullConfig.url || '',
        method: fullConfig.method || 'GET',
        status: axiosError.response?.status,
        reason: `${axiosError.message} (attempt ${attempt})`,
        userId: userInfo.userId,
        email: userInfo.email,
      });

      // Check if we should retry
      if (attempt < finalConfig.maxAttempts && isRetryableError(axiosError)) {
        const delay = calculateDelay(attempt, finalConfig);
        await sleep(delay);
        continue;
      }

      // Extract error message
      const errorResponse = axiosError.response?.data as ApiError | undefined;
      const errorMessage = errorResponse?.message || axiosError.message || 'An error occurred';

      return {
        success: false,
        error: errorMessage,
        attemptsMade,
      };
    }
  }

  return {
    success: false,
    error: lastError?.message || 'Max retries exceeded',
    attemptsMade,
  };
}

/**
 * GET request helper
 */
export async function get<T>(
  url: string,
  params?: Record<string, unknown>,
  retryConfig?: Partial<RetryConfig>,
): Promise<RetryResult<T>> {
  return apiRequest<T>(
    {
      method: 'GET',
      url,
      params,
    },
    retryConfig,
  );
}

/**
 * POST request helper
 */
export async function post<T>(
  url: string,
  data?: unknown,
  retryConfig?: Partial<RetryConfig>,
): Promise<RetryResult<T>> {
  return apiRequest<T>(
    {
      method: 'POST',
      url,
      data,
    },
    retryConfig,
  );
}

/**
 * PUT request helper
 */
export async function put<T>(
  url: string,
  data?: unknown,
  retryConfig?: Partial<RetryConfig>,
): Promise<RetryResult<T>> {
  return apiRequest<T>(
    {
      method: 'PUT',
      url,
      data,
    },
    retryConfig,
  );
}

/**
 * PATCH request helper
 */
export async function patch<T>(
  url: string,
  data?: unknown,
  retryConfig?: Partial<RetryConfig>,
): Promise<RetryResult<T>> {
  return apiRequest<T>(
    {
      method: 'PATCH',
      url,
      data,
    },
    retryConfig,
  );
}

/**
 * DELETE request helper
 */
export async function del<T>(
  url: string,
  retryConfig?: Partial<RetryConfig>,
): Promise<RetryResult<T>> {
  return apiRequest<T>(
    {
      method: 'DELETE',
      url,
    },
    retryConfig,
  );
}

export default {
  get,
  post,
  put,
  patch,
  del,
  apiRequest,
};
