/**
 * useDuplicateDetection Hook - UI Only (No API calls)
 * Detects duplicate transactions using intelligent algorithms
 */

import {useState, useCallback} from 'react';
import {
  Transaction,
  PlaidError,
} from '../types';
import {
  detectDuplicates,
  findDuplicatesForTransaction,
  DuplicateMatch,
} from '../utils/duplicateDetection';

interface UseDuplicateDetectionReturn {
  detectedDuplicates: DuplicateMatch[];
  isDetecting: boolean;
  error: PlaidError | null;
  detectInTransactions: (transactions: Transaction[]) => void;
  detectForSingleTransaction: (
    transaction: Transaction,
    existingTransactions: Transaction[],
  ) => void;
  mergeDuplicates: (
    primaryId: string,
    duplicateIds: string[],
  ) => Promise<boolean>;
  dismissDuplicate: (transaction1Id: string, transaction2Id: string) => void;
  getHighConfidenceDuplicates: () => DuplicateMatch[];
  getMediumConfidenceDuplicates: () => DuplicateMatch[];
  getLowConfidenceDuplicates: () => DuplicateMatch[];
  clearDuplicates: () => void;
}

const useDuplicateDetection = (): UseDuplicateDetectionReturn => {
  const [detectedDuplicates, setDetectedDuplicates] = useState<DuplicateMatch[]>(
    [],
  );
  const [isDetecting, setIsDetecting] = useState(false);
  const [error, setError] = useState<PlaidError | null>(null);

  /**
   * Detect duplicates in a list of transactions - UI only
   */
  const detectInTransactions = useCallback((transactions: Transaction[]) => {
    setIsDetecting(true);
    setError(null);

    try {
      const duplicates = detectDuplicates(transactions, 70); // 70% similarity threshold
      setDetectedDuplicates(duplicates);
    } catch (err: any) {
      const plaidError: PlaidError = {
        errorType: 'DUPLICATE_DETECTION_ERROR',
        errorCode: 'DETECTION_FAILED',
        errorMessage: err.message || 'Failed to detect duplicates',
      };
      setError(plaidError);
    } finally {
      setIsDetecting(false);
    }
  }, []);

  /**
   * Detect duplicates for a single transaction - UI only
   */
  const detectForSingleTransaction = useCallback(
    (transaction: Transaction, existingTransactions: Transaction[]) => {
      setIsDetecting(true);
      setError(null);

      try {
        const duplicates = findDuplicatesForTransaction(
          transaction,
          existingTransactions,
          70,
        );

        if (duplicates.length > 0) {
          setDetectedDuplicates(prev => [...prev, ...duplicates]);
        }
      } catch (err: any) {
        const plaidError: PlaidError = {
          errorType: 'DUPLICATE_DETECTION_ERROR',
          errorCode: 'DETECTION_FAILED',
          errorMessage: err.message || 'Failed to detect duplicates',
        };
        setError(plaidError);
      } finally {
        setIsDetecting(false);
      }
    },
    [],
  );

  /**
   * Merge duplicate transactions - UI only, no API call
   */
  const mergeDuplicates = useCallback(
    async (primaryId: string, duplicateIds: string[]): Promise<boolean> => {
      // Remove merged duplicates from detected list
      setDetectedDuplicates(prev =>
        prev.filter(
          dup =>
            !(
              duplicateIds.includes(dup.transaction1.transactionId) ||
              duplicateIds.includes(dup.transaction2.transactionId)
            ),
        ),
      );

      // UI only - implement actual API call in your backend integration
      return true;
    },
    [],
  );

  /**
   * Dismiss a duplicate (mark as not duplicate)
   */
  const dismissDuplicate = useCallback(
    (transaction1Id: string, transaction2Id: string) => {
      setDetectedDuplicates(prev =>
        prev.filter(
          dup =>
            !(
              (dup.transaction1.transactionId === transaction1Id &&
                dup.transaction2.transactionId === transaction2Id) ||
              (dup.transaction1.transactionId === transaction2Id &&
                dup.transaction2.transactionId === transaction1Id)
            ),
        ),
      );
    },
    [],
  );

  /**
   * Get high confidence duplicates (90%+)
   */
  const getHighConfidenceDuplicates = useCallback(() => {
    return detectedDuplicates.filter(
      dup => dup.matchType === 'exact' || dup.matchType === 'high',
    );
  }, [detectedDuplicates]);

  /**
   * Get medium confidence duplicates (70-89%)
   */
  const getMediumConfidenceDuplicates = useCallback(() => {
    return detectedDuplicates.filter(dup => dup.matchType === 'medium');
  }, [detectedDuplicates]);

  /**
   * Get low confidence duplicates (<70%)
   */
  const getLowConfidenceDuplicates = useCallback(() => {
    return detectedDuplicates.filter(dup => dup.matchType === 'low');
  }, [detectedDuplicates]);

  /**
   * Clear all detected duplicates
   */
  const clearDuplicates = useCallback(() => {
    setDetectedDuplicates([]);
    setError(null);
  }, []);

  return {
    detectedDuplicates,
    isDetecting,
    error,
    detectInTransactions,
    detectForSingleTransaction,
    mergeDuplicates,
    dismissDuplicate,
    getHighConfidenceDuplicates,
    getMediumConfidenceDuplicates,
    getLowConfidenceDuplicates,
    clearDuplicates,
  };
};

export default useDuplicateDetection;

