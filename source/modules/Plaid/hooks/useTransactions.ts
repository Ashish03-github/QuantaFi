import { View, Text } from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';
import { PlaidError, Transaction } from '../types';
import { useSelector } from 'react-redux';
import { RootState } from '../../../redux/store';
import PlaidService from '../services';

const useTransactions = (accountId?: string) => {
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<PlaidError | null>(null);
    const [hasMore, setHasMore] = useState(false);
    const [page, setPage] = useState(1);
    const { userDetails } = useSelector((state: RootState) => state.loginReducer);

    const fetchTransactions = useCallback(async (
        startDate?: string,
        endDate?: string,
        resetPage: boolean = false
    ) => {
        if (!userDetails?.accessToken || !accountId) {return;}

        try {
            setLoading(true);
            setError(null);

            const currentPage = resetPage ? 1 : page;
            const response = await PlaidService.getTransactions(
                accountId,
                userDetails.accessToken,
                startDate,
                endDate,
                currentPage,
                50
            );

            if (resetPage) {
                setTransactions(response.transactions);
                setPage(2);
            } else {
                setTransactions(prev => [...prev, ...response.transactions]);
                setPage(prev => prev + 1);
            }

            setHasMore(response.hasMore);
        } catch (err: any) {
            setError({
                errorType: 'API_ERROR',
                errorCode: 'FETCH_TRANSACTIONS_ERROR',
                errorMessage: err.message,
            });
        } finally {
            setLoading(false);
        }
    }, [userDetails?.accessToken, accountId, page]);

    const loadMoreTransactions = useCallback(() => {
        if (hasMore && !loading) {
            fetchTransactions();
        }
    }, [hasMore, loading, fetchTransactions]);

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
        loading,
        error,
        hasMore,
        fetchTransactions,
        loadMoreTransactions,
        refreshTransactions,
    };
};

export default useTransactions;
