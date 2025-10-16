import { View, Text } from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';
import { PlaidError, Transaction, PlaidTransactionsResponse, TransactionsResponse } from '../types';
import useApi from '../../../hooks/useApi';
import useToast from '../../../hooks/useToast';
import { transformTransactions, getMissingFieldsReport } from '../utils/transactionTransformer';

const useGetBankTransactions = () => {
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [error, setError] = useState<PlaidError | null>(null);

    const { loading: isFetchingTransactions, makeApiCall } = useApi({
        url: '/plaid/transactions',
        method: 'GET',
    });
    const { showToast } = useToast();

    const fetchTransactions = async () => {
        try {
            setError(null);

            const { response, error } = await makeApiCall<undefined, TransactionsResponse>();

            if (response?.success && response.transactions) {
                // Transform API transactions to ensure all required UI fields exist
                const transformedTransactions = transformTransactions(response.transactions);

                // Log missing fields report for first transaction (for debugging/documentation)
                // if (response.transactions.length > 0 && __DEV__) {
                //     const missingFields = getMissingFieldsReport(response.transactions[0]);
                //     if (missingFields.length > 0) {
                //         console.log('⚠️ API Missing Fields:', missingFields);
                //         console.log('These fields are being filled with fallback data');
                //     }
                // }

                setTransactions(transformedTransactions);
                // showToast('success', 'Bank transactions fetched successfully.');
            }

            if (error) {
                setError({
                    errorType: 'API_ERROR',
                    errorCode: 'FETCH_TRANSACTIONS_ERROR',
                    errorMessage: error.message,
                });
                showToast('error', error.message);
                setTransactions([]);
            }
        } catch (err: any) {
            setError({
                errorType: 'API_ERROR',
                errorCode: 'FETCH_TRANSACTIONS_ERROR',
                errorMessage: err.message,
            });
            showToast('error', err.message);
            setTransactions([]);
        }
    }

    useEffect(() => {
        fetchTransactions()
    }, [])

    // const loadMoreTransactions = useCallback(() => {
    //     if (hasMore && !isFetchingTransactions) {
    //         fetchTransactions();
    //     }
    // }, [hasMore, isFetchingTransactions, fetchTransactions]);

    // const refreshTransactions = useCallback(() => {
    //     fetchTransactions(undefined, undefined, true);
    // }, [fetchTransactions]);

    // useEffect(() => {
    //     if (accountId) {
    //         fetchTransactions(undefined, undefined, true);
    //     }
    // }, [accountId, fetchTransactions]);

    return {
        error,
        transactions,
        isFetchingTransactions,
        fetchTransactions,
        // loadMoreTransactions,
        // refreshTransactions,
    };
};

export default useGetBankTransactions;
