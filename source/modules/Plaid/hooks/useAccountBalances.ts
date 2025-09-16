import { View, Text } from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';
import PlaidService from '../services';
import { AccountBalance, PlaidError } from '../types';
import { useSelector } from 'react-redux';
import { RootState } from '../../../redux/store';

const useAccountBalances = () => {
    const [balances, setBalances] = useState<AccountBalance[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<PlaidError | null>(null);
    const { userDetails } = useSelector((state: RootState) => state.loginReducer);

    const fetchBalances = useCallback(async () => {
        if (!userDetails?.accessToken) {return;}

        try {
            setLoading(true);
            setError(null);
            const response = await PlaidService.getAccountBalances(userDetails.accessToken);
            setBalances(response.balances);
        } catch (err: any) {
            setError({
                errorType: 'API_ERROR',
                errorCode: 'FETCH_BALANCES_ERROR',
                errorMessage: err.message,
            });
        } finally {
            setLoading(false);
        }
    }, [userDetails?.accessToken]);

    useEffect(() => {
        fetchBalances();
    }, [fetchBalances]);

    return {
        balances,
        loading,
        error,
        fetchBalances,
    };
};

export default useAccountBalances;
