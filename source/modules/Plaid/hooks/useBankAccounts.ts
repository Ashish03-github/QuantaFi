import { View, Text } from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';
import { BankAccount, PlaidError } from '../types';
import { RootState } from '../../../redux/store';
import { useSelector } from 'react-redux';
import PlaidService from '../services';

const useBankAccounts = () => {
    const [accounts, setAccounts] = useState<BankAccount[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<PlaidError | null>(null);
    const { userDetails } = useSelector((state: RootState) => state.loginReducer);

    const fetchAccounts = useCallback(async () => {
        if (!userDetails?.accessToken) {return;}

        try {
            setLoading(true);
            setError(null);
            const response = await PlaidService.getBankAccounts(userDetails.accessToken);
            setAccounts(response.accounts);
        } catch (err: any) {
            setError({
                errorType: 'API_ERROR',
                errorCode: 'FETCH_ACCOUNTS_ERROR',
                errorMessage: err.message,
            });
        } finally {
            setLoading(false);
        }
    }, [userDetails?.accessToken]);

    const disconnectAccount = useCallback(async (accountId: string) => {
        if (!userDetails?.accessToken) {return;}

        try {
            setLoading(true);
            setError(null);
            await PlaidService.disconnectAccount(accountId, userDetails.accessToken);
            // Refresh accounts list
            await fetchAccounts();
        } catch (err: any) {
            setError({
                errorType: 'API_ERROR',
                errorCode: 'DISCONNECT_ACCOUNT_ERROR',
                errorMessage: err.message,
            });
        } finally {
            setLoading(false);
        }
    }, [userDetails?.accessToken, fetchAccounts]);

    const updateAccountSettings = useCallback(async (
        accountId: string,
        settings: { isActive: boolean; name?: string }
    ) => {
        if (!userDetails?.accessToken) {return;}

        try {
            setLoading(true);
            setError(null);
            await PlaidService.updateAccountSettings(accountId, settings, userDetails.accessToken);
            // Refresh accounts list
            await fetchAccounts();
        } catch (err: any) {
            setError({
                errorType: 'API_ERROR',
                errorCode: 'UPDATE_ACCOUNT_ERROR',
                errorMessage: err.message,
            });
        } finally {
            setLoading(false);
        }
    }, [userDetails?.accessToken, fetchAccounts]);

    useEffect(() => {
        fetchAccounts();
    }, [fetchAccounts]);

    return {
        accounts,
        loading,
        error,
        fetchAccounts,
        disconnectAccount,
        updateAccountSettings,
    };
};

export default useBankAccounts;
