import React, {useState, useCallback} from 'react';
import {PlaidError, Transaction} from '../types';
import useApi from '../../../hooks/useApi';
import useToast from '../../../hooks/useToast';
import {transformTransaction} from '../utils/transactionTransformer';
import {
  DuplicateMatch,
  getMatchReasons,
  getMatchType,
} from '../utils/duplicateDetection';
import {mockDuplicateTransactions} from '../utils/mockDuplicateTransactions';

interface PendingConfirmationTransaction {
  transactionId: string;
  amount: number;
  date: string;
  merchantName: string;
  accountId: string;
}

interface PendingConfirmation {
  confirmationId: string;
  confidence: number;
  createdAt: string;
  newTransaction: PendingConfirmationTransaction;
  matchedTransaction: PendingConfirmationTransaction;
}

interface PendingConfirmationsResponse {
  success: boolean;
  count: number;
  confirmations: PendingConfirmation[];
}

const toTransaction = (
  transaction: PendingConfirmationTransaction,
): Transaction => {
  return transformTransaction({
    transactionId: transaction.transactionId,
    accountId: transaction.accountId,
    amount: transaction.amount,
    date: transaction.date,
    merchantName: transaction.merchantName,
    name: transaction.merchantName,
  });
};

const deriveMatchType = (confidence: number | undefined) => {
  const score = typeof confidence === 'number' ? confidence : 0;
  return {
    similarityScore: score,
    matchType: getMatchType(score),
  };
};

const useGetDuplicateTransactions = () => {
  const [duplicateTransactions, setDuplicateTransactions] = useState<
    DuplicateMatch[]
  >([]);
  const [error, setError] = useState<PlaidError | null>(null);

  const {loading: isFetchingDuplicates, makeApiCall} = useApi({
    url: '/plaid/transactions/pending-confirmations',
    method: 'GET',
  });
  const {showToast} = useToast();

  const fetchDuplicateTransactions = useCallback(async () => {
    try {
      setError(null);

      const {response, error: apiError} = await makeApiCall<
        undefined,
        PendingConfirmationsResponse
      >();

      if (response?.success && Array.isArray(response.confirmations)) {
        const transformedDuplicates: DuplicateMatch[] = response.confirmations.map(
          confirmation => {
            const transaction1 = toTransaction(confirmation.newTransaction);
            const transaction2 = toTransaction(confirmation.matchedTransaction);
            const {similarityScore, matchType} = deriveMatchType(
              confirmation.confidence,
            );

            return {
              confirmationId: confirmation.confirmationId,
              transaction1,
              transaction2,
              similarityScore,
              matchType,
              matchReasons: getMatchReasons(transaction1, transaction2),
            };
          },
        );
        setDuplicateTransactions(transformedDuplicates);
        return;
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

