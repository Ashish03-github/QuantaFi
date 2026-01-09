/**
 * Retry Manager Class
 * Tracks retry state across multiple operations
 */

import { RetryConfig, RetryState, RetryResult } from './retryTypes';
import { DEFAULT_RETRY_CONFIG } from './retryConfig';
import { calculateDelay } from './retryDelayCalculator';

export class RetryManager {
  private state: Map<string, RetryState>;
  private config: RetryConfig;

  constructor(config: Partial<RetryConfig> = {}) {
    this.state = new Map();
    this.config = {...DEFAULT_RETRY_CONFIG, ...config};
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


