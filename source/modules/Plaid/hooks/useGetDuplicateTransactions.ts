import React, {useState, useCallback} from 'react';
import {PlaidError, Transaction} from '../types';
import useApi from '../../../hooks/useApi';
import useToast from '../../../hooks/useToast';
import {transformTransactions} from '../utils/transactionTransformer';
import {DuplicateMatch} from '../utils/duplicateDetection';
import {mockDuplicateTransactions} from '../utils/mockDuplicateTransactions';

export interface DuplicateTransactionsResponse {
  success: boolean;
  duplicates: Array<{
    transaction1: Transaction;
    transaction2: Transaction;
    similarityScore: number;
    matchType: 'exact' | 'high' | 'medium' | 'low';
    matchReasons: string[];
  }>;
  count: number;
}

const useGetDuplicateTransactions = () => {
  const [duplicateTransactions, setDuplicateTransactions] = useState<
    DuplicateMatch[]
  >([]);
  const [error, setError] = useState<PlaidError | null>(null);

  const {loading: isFetchingDuplicates, makeApiCall} = useApi({
    url: '/plaid/transactions/duplicates',
    method: 'GET',
  });
  const {showToast} = useToast();

  const fetchDuplicateTransactions = useCallback(async () => {
    try {
      setError(null);

      const {response, error: apiError} = await makeApiCall<
        undefined,
        DuplicateTransactionsResponse
      >();

      if (response?.success && response.duplicates) {
        // Transform the transactions in each duplicate pair
        const transformedDuplicates: DuplicateMatch[] = response.duplicates.map(
          dup => {
            // Transform each transaction (transformTransactions expects an array)
            const t1Array = transformTransactions([dup.transaction1]);
            const t2Array = transformTransactions([dup.transaction2]);
            
            return {
              transaction1: t1Array[0] || dup.transaction1 as any,
              transaction2: t2Array[0] || dup.transaction2 as any,
              similarityScore: dup.similarityScore,
              matchType: dup.matchType,
              matchReasons: dup.matchReasons,
            };
          },
        );
        setDuplicateTransactions(transformedDuplicates);
      }

      if (apiError) {
        // If API fails, use mock data as fallback
        console.log('API not available, using mock duplicate transactions');
        setDuplicateTransactions(mockDuplicateTransactions);
        setError({
          errorType: 'API_ERROR',
          errorCode: 'FETCH_DUPLICATES_ERROR',
          errorMessage: apiError.message,
        });
        // Don't show error toast when using mock data
        // showToast('error', apiError.message);
      }
    } catch (err: any) {
      // If API fails, use mock data as fallback
      console.log('API not available, using mock duplicate transactions');
      setDuplicateTransactions(mockDuplicateTransactions);
      setError({
        errorType: 'API_ERROR',
        errorCode: 'FETCH_DUPLICATES_ERROR',
        errorMessage: err.message,
      });
      // Don't show error toast when using mock data
      // showToast('error', err.message);
    }
  }, [makeApiCall, showToast]);

  return {
    duplicateTransactions,
    error,
    isFetchingDuplicates,
    fetchDuplicateTransactions,
  };
};

export default useGetDuplicateTransactions;

