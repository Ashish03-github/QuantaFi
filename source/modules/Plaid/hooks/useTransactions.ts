import { View, Text } from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';
import { PlaidError, Transaction, PlaidTransactionsResponse } from '../types';
import useApi from '../../../hooks/useApi';
import useToast from '../../../hooks/useToast';

const useTransactions = (accountId?: string) => {
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [error, setError] = useState<PlaidError | null>(null);
    const [hasMore, setHasMore] = useState(false);
    const [page, setPage] = useState(1);
    
    const { loading: isFetchingTransactions, makeApiCall } = useApi({
        url: '/plaid/transactions',
        method: 'GET',
    });
    const { showToast } = useToast();

    const fetchTransactions = useCallback(async (
        startDate?: string,
        endDate?: string,
        resetPage: boolean = false
    ) => {
        if (!accountId) {return;}

        try {
            setError(null);

            const currentPage = resetPage ? 1 : page;
            const params = {
                accountId,
                page: currentPage,
                limit: 50,
                ...(startDate && { startDate }),
                ...(endDate && { endDate }),
            };

            const { response, error } = await makeApiCall<typeof params, any>(params);

            if (response?.success && response.transactions) {
                if (resetPage) {
                    setTransactions(response.transactions);
                    setPage(2);
                } else {
                    setTransactions(prev => [...prev, ...response.transactions]);
                    setPage(prev => prev + 1);
                }
                setHasMore(response.hasMore || false);
            } else if (response?.message) {
                setError({
                    errorType: 'API_ERROR',
                    errorCode: 'FETCH_TRANSACTIONS_ERROR',
                    errorMessage: response.message,
                });
                showToast('error', response.message);
                setTransactions([]);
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
    }, [accountId, page, makeApiCall, showToast]);

    const loadMoreTransactions = useCallback(() => {
        if (hasMore && !isFetchingTransactions) {
            fetchTransactions();
        }
    }, [hasMore, isFetchingTransactions, fetchTransactions]);

    const refreshTransactions = useCallback(() => {
        fetchTransactions(undefined, undefined, true);
    }, [fetchTransactions]);

    useEffect(() => {
        if (accountId) {
            fetchTransactions(undefined, undefined, true);
        }
    }, [accountId, fetchTransactions]);

    return {
        transactions,
        loading: isFetchingTransactions,
        error,
        hasMore,
        fetchTransactions,
        loadMoreTransactions,
        refreshTransactions,
    };
};

export default useTransactions;
