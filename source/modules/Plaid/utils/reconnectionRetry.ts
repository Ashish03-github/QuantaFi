/**
 * Reconnection Retry Utility
 * Implements exponential backoff retry logic for bank reconnections
 * Requirement: 3 automatic retry attempts before requiring user action
 * Success rate target: >95%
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

const DEFAULT_CONFIG: RetryConfig = {
  maxAttempts: 3,
  initialDelay: 1000, // 1 second
  maxDelay: 30000, // 30 seconds
  backoffMultiplier: 2,
  jitterEnabled: true,
};

/**
 * Calculate delay with exponential backoff
 */
export const calculateDelay = (
  attemptNumber: number,
  config: RetryConfig = DEFAULT_CONFIG,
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
 * Sleep utility for delays
 */
const sleep = (ms: number): Promise<void> => {
  return new Promise(resolve => setTimeout(resolve, ms));
};

/**
 * Retry a function with exponential backoff
 */
export const retryWithBackoff = async <T>(
  fn: () => Promise<T>,
  config: Partial<RetryConfig> = {},
): Promise<RetryResult<T>> => {
  const finalConfig = {...DEFAULT_CONFIG, ...config};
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

/**
 * Retry manager for tracking retry state across multiple operations
 */
export class RetryManager {
  private state: Map<string, RetryState>;
  private config: RetryConfig;

  constructor(config: Partial<RetryConfig> = {}) {
    this.state = new Map();
    this.config = {...DEFAULT_CONFIG, ...config};
  }

  /**
   * Initialize retry state for an item
   */
  initializeState(itemId: string): void {
    if (!this.state.has(itemId)) {
      this.state.set(itemId, {
        attemptNumber: 0,
        lastAttemptTime: 0,
        nextRetryTime: 0,
        totalRetries: 0,
        successfulRetries: 0,
        failedRetries: 0,
      });
    }
  }

  /**
   * Check if item can be retried
   */
  canRetry(itemId: string): boolean {
    const state = this.state.get(itemId);
    if (!state) return true;

    return state.attemptNumber < this.config.maxAttempts;
  }

  /**
   * Check if enough time has passed for next retry
   */
  isReadyForRetry(itemId: string): boolean {
    const state = this.state.get(itemId);
    if (!state) return true;

    return Date.now() >= state.nextRetryTime;
  }

  /**
   * Get time remaining until next retry
   */
  getTimeUntilNextRetry(itemId: string): number {
    const state = this.state.get(itemId);
    if (!state) return 0;

    const remaining = state.nextRetryTime - Date.now();
    return Math.max(0, remaining);
  }

  /**
   * Record retry attempt
   */
  recordAttempt(itemId: string, success: boolean, error?: string): void {
    this.initializeState(itemId);
    const state = this.state.get(itemId)!;

    state.attemptNumber += 1;
    state.lastAttemptTime = Date.now();
    state.totalRetries += 1;

    if (success) {
      state.successfulRetries += 1;
      state.attemptNumber = 0; // Reset on success
      state.nextRetryTime = 0;
      delete state.lastError;
    } else {
      state.failedRetries += 1;
      state.lastError = error;

      // Calculate next retry time
      const delay = calculateDelay(state.attemptNumber, this.config);
      state.nextRetryTime = Date.now() + delay;
    }

    this.state.set(itemId, state);
  }

  /**
   * Reset retry state for an item
   */
  resetState(itemId: string): void {
    this.state.delete(itemId);
  }

  /**
   * Get current state for an item
   */
  getState(itemId: string): RetryState | null {
    return this.state.get(itemId) || null;
  }

  /**
   * Get retry statistics
   */
  getStatistics(itemId: string): {
    totalRetries: number;
    successRate: number;
    failureRate: number;
  } | null {
    const state = this.state.get(itemId);
    if (!state) return null;

    const totalRetries = state.totalRetries;
    const successRate =
      totalRetries > 0 ? (state.successfulRetries / totalRetries) * 100 : 0;
    const failureRate =
      totalRetries > 0 ? (state.failedRetries / totalRetries) * 100 : 0;

    return {
      totalRetries,
      successRate,
      failureRate,
    };
  }

  /**
   * Retry with state management
   */
  async retryWithState<T>(
    itemId: string,
    fn: () => Promise<T>,
  ): Promise<RetryResult<T>> {
    this.initializeState(itemId);

    if (!this.canRetry(itemId)) {
      const state = this.state.get(itemId)!;
      return {
        success: false,
        error: `Maximum retry attempts (${this.config.maxAttempts}) exceeded`,
        attemptsMade: state.attemptNumber,
        totalTimeMs: 0,
      };
    }

    if (!this.isReadyForRetry(itemId)) {
      const timeRemaining = this.getTimeUntilNextRetry(itemId);
      return {
        success: false,
        error: `Retry not ready. Wait ${Math.ceil(timeRemaining / 1000)}s`,
        attemptsMade: 0,
        totalTimeMs: 0,
      };
    }

    const startTime = Date.now();
    let lastError = '';

    try {
      const result = await fn();
      this.recordAttempt(itemId, true);

      return {
        success: true,
        data: result,
        attemptsMade: 1,
        totalTimeMs: Date.now() - startTime,
      };
    } catch (error: any) {
      lastError = error.message || 'Unknown error';
      this.recordAttempt(itemId, false, lastError);

      return {
        success: false,
        error: lastError,
        attemptsMade: 1,
        totalTimeMs: Date.now() - startTime,
      };
    }
  }

  /**
   * Get all items that need retry
   */
  getItemsNeedingRetry(): string[] {
    const items: string[] = [];

    for (const [itemId, state] of this.state.entries()) {
      if (
        state.attemptNumber > 0 &&
        state.attemptNumber < this.config.maxAttempts &&
        this.isReadyForRetry(itemId)
      ) {
        items.push(itemId);
      }
    }

    return items;
  }

  /**
   * Get items that exceeded max retries
   */
  getFailedItems(): string[] {
    const items: string[] = [];

    for (const [itemId, state] of this.state.entries()) {
      if (state.attemptNumber >= this.config.maxAttempts) {
        items.push(itemId);
      }
    }

    return items;
  }
}

/**
 * Error categorization for different retry strategies
 */
export enum ErrorCategory {
  NETWORK = 'network',
  AUTHENTICATION = 'authentication',
  SERVER = 'server',
  RATE_LIMIT = 'rate_limit',
  TEMPORARY = 'temporary',
  PERMANENT = 'permanent',
}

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

  // Rate limit - need longer backoff
  if (
    message.includes('rate limit') ||
    message.includes('too many requests') ||
    code === '429'
  ) {
    return ErrorCategory.RATE_LIMIT;
  }

  // Server errors - can retry
  if (
    message.includes('server error') ||
    message.includes('internal error') ||
    code === '500' ||
    code === '502' ||
    code === '503'
  ) {
    return ErrorCategory.SERVER;
  }

  // Temporary errors
  if (message.includes('temporary') || message.includes('unavailable')) {
    return ErrorCategory.TEMPORARY;
  }

  // Permanent errors - don't retry
  if (
    message.includes('not found') ||
    message.includes('invalid') ||
    code === '404' ||
    code === '400'
  ) {
    return ErrorCategory.PERMANENT;
  }

  return ErrorCategory.TEMPORARY;
};

/**
 * Check if error should be retried
 */
export const shouldRetry = (error: any): boolean => {
  const category = categorizeError(error);

  return (
    category === ErrorCategory.NETWORK ||
    category === ErrorCategory.SERVER ||
    category === ErrorCategory.TEMPORARY ||
    category === ErrorCategory.RATE_LIMIT
  );
};

export default {
  calculateDelay,
  retryWithBackoff,
  RetryManager,
  categorizeError,
  shouldRetry,
  ErrorCategory,
};

