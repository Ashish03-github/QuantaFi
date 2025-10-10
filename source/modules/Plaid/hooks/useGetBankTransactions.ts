import { View, Text } from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';
import { PlaidError, Transaction, PlaidTransactionsResponse, TransactionsResponse } from '../types';
import useApi from '../../../hooks/useApi';
import useToast from '../../../hooks/useToast';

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
                // console.log('Fetched transactions:', response);
                // showToast('success', 'Bank transactions fetched successfully.');
                setTransactions(response.transactions);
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
