import { View, Text } from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';
import { BankAccount, PlaidError, PlaidAccountsResponse, PlaidLinkedAccountsResponse, InstitutionConnection } from '../types';
import useApi from '../../../hooks/useApi';
import useToast from '../../../hooks/useToast';
import { useFocusEffect } from '@react-navigation/native';

const useGetBankAccounts = () => {
    const [accounts, setAccounts] = useState<InstitutionConnection[]>([]);
    const [error, setError] = useState<PlaidError | null>(null);

    const { loading: isFetchingAccounts, makeApiCall: fetchAccountsApiCall } = useApi({
        url: '/plaid/accounts',
        method: 'GET',
    });

    const { showToast } = useToast();

    const fetchAccounts = async () => {
        try {
            setError(null);
            const { response, error } = await fetchAccountsApiCall<undefined, PlaidLinkedAccountsResponse>();

            if (response?.success && response.accounts) {
                setAccounts(response.accounts);
            }

            if (error) {
                setError({
                    errorType: 'API_ERROR',
                    errorCode: 'FETCH_ACCOUNTS_ERROR',
                    errorMessage: error.message || '',
                });
                // showToast('error', error.message);
                setAccounts([]);
            }
        } catch (err: any) {
            setError({
                errorType: 'API_ERROR',
                errorCode: 'FETCH_ACCOUNTS_ERROR',
                errorMessage: err.message,
            });
            // showToast('error', err.message);
            setAccounts([]);
        }
    }

    useFocusEffect(
        useCallback(() => {
            fetchAccounts();
        }, [])
    );

    return {
        error,
        accounts,
        fetchAccounts,
        isFetchingAccounts,
    };
};

export default useGetBankAccounts;
