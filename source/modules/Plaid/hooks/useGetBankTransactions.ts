import { View, Text } from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';
import { PlaidError, Transaction, PlaidTransactionsResponse, TransactionsResponse } from '../types';
import useApi from '../../../hooks/useApi';
import useToast from '../../../hooks/useToast';
import { transformTransactions, getMissingFieldsReport } from '../utils/transactionTransformer';
import { useFocusEffect } from '@react-navigation/native';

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
                const transformedTransactions = transformTransactions(response.transactions);
                setTransactions(transformedTransactions);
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

    // useFocusEffect(() => {
    //     fetchTransactions()
    // }, [])

    useFocusEffect(
        useCallback(() => {
            fetchTransactions()
        }, [])
    )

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
