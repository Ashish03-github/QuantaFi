import { View, Text } from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';
import { AccountBalance, PlaidError, PlaidBalanceResponse } from '../types';
import useApi from '../../../hooks/useApi';
import useToast from '../../../hooks/useToast';
import { useFocusEffect } from '@react-navigation/native';

const useAccountBalances = () => {
    const [balances, setBalances] = useState<AccountBalance[]>([]);
    const [error, setError] = useState<PlaidError | null>(null);
    
    const { loading: isFetchingBalances, makeApiCall } = useApi({
        url: '/plaid/balances',
        method: 'GET',
    });
    const { showToast } = useToast();

    const fetchBalances = useCallback(async () => {
        try {
            setError(null);
            const { response, error } = await makeApiCall<undefined, any>();
            
            if (response?.success && response.balances) {
                setBalances(response.balances);
            } else if (response?.message) {
                setError({
                    errorType: 'API_ERROR',
                    errorCode: 'FETCH_BALANCES_ERROR',
                    errorMessage: response.message,
                });
                showToast('error', response.message);
                setBalances([]);
            }
            
            if (error) {
                setError({
                    errorType: 'API_ERROR',
                    errorCode: 'FETCH_BALANCES_ERROR',
                    errorMessage: error.message,
                });
                showToast('error', error.message);
                setBalances([]);
            }
        } catch (err: any) {
            setError({
                errorType: 'API_ERROR',
                errorCode: 'FETCH_BALANCES_ERROR',
                errorMessage: err.message,
            });
            showToast('error', err.message);
            setBalances([]);
        }
    }, [makeApiCall, showToast]);

    useFocusEffect(
        useCallback(() => {
            fetchBalances();
        }, [fetchBalances])
    );

    return {
        balances,
        loading: isFetchingBalances,
        error,
        fetchBalances,
    };
};

export default useAccountBalances;
