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

    // const { loading: isDisconnectingAccount, makeApiCall: disconnectAccountApiCall } = useApi({
    //     url: '/plaid/disconnect-account',
    //     method: 'DELETE',
    // });

    // const { loading: isUpdatingAccount, makeApiCall: updateAccountApiCall } = useApi({
    //     url: '/plaid/update-account',
    //     method: 'PUT',
    // });

    const { showToast } = useToast();

    const fetchAccounts = async () => {
        try {
            setError(null);
            const { response, error } = await fetchAccountsApiCall<undefined, PlaidLinkedAccountsResponse>();

            if (response?.success && response.accounts) {
                // console.log('Fetched accounts:', response.accounts);
                setAccounts(response.accounts);
                // showToast('success', 'Bank accounts fetched successfully');
            }

            if (error) {
                setError({
                    errorType: 'API_ERROR',
                    errorCode: 'FETCH_ACCOUNTS_ERROR',
                    errorMessage: error.message,
                });
                showToast('error', error.message);
                setAccounts([]);
            }
        } catch (err: any) {
            setError({
                errorType: 'API_ERROR',
                errorCode: 'FETCH_ACCOUNTS_ERROR',
                errorMessage: err.message,
            });
            showToast('error', err.message);
            setAccounts([]);
        }
    }

    // const disconnectAccount = useCallback(async (accountId: string) => {
    //     try {
    //         setError(null);
    //         const { response, error } = await disconnectAccountApiCall<{ accountId: string }, any>({ accountId });

    //         if (response?.success) {
    //             showToast('success', response.message || 'Account disconnected successfully');
    //             // Refresh accounts list
    //             await fetchAccounts();
    //         } else if (response?.message) {
    //             setError({
    //                 errorType: 'API_ERROR',
    //                 errorCode: 'DISCONNECT_ACCOUNT_ERROR',
    //                 errorMessage: response.message,
    //             });
    //             showToast('error', response.message);
    //         }

    //         if (error) {
    //             setError({
    //                 errorType: 'API_ERROR',
    //                 errorCode: 'DISCONNECT_ACCOUNT_ERROR',
    //                 errorMessage: error.message,
    //             });
    //             showToast('error', error.message);
    //         }
    //     } catch (err: any) {
    //         setError({
    //             errorType: 'API_ERROR',
    //             errorCode: 'DISCONNECT_ACCOUNT_ERROR',
    //             errorMessage: err.message,
    //         });
    //         showToast('error', err.message);
    //     }
    // }, [disconnectAccountApiCall, fetchAccounts, showToast]);

    // const updateAccountSettings = useCallback(async (
    //     accountId: string,
    //     settings: { isActive: boolean; name?: string }
    // ) => {
    //     try {
    //         setError(null);
    //         const { response, error } = await updateAccountApiCall<{ accountId: string; isActive: boolean; name?: string }, any>({ accountId, ...settings });

    //         if (response?.success) {
    //             showToast('success', response.message || 'Account updated successfully');
    //             // Refresh accounts list
    //             await fetchAccounts();
    //         } else if (response?.message) {
    //             setError({
    //                 errorType: 'API_ERROR',
    //                 errorCode: 'UPDATE_ACCOUNT_ERROR',
    //                 errorMessage: response.message,
    //             });
    //             showToast('error', response.message);
    //         }

    //         if (error) {
    //             setError({
    //                 errorType: 'API_ERROR',
    //                 errorCode: 'UPDATE_ACCOUNT_ERROR',
    //                 errorMessage: error.message,
    //             });
    //             showToast('error', error.message);
    //         }
    //     } catch (err: any) {
    //         setError({
    //             errorType: 'API_ERROR',
    //             errorCode: 'UPDATE_ACCOUNT_ERROR',
    //             errorMessage: err.message,
    //         });
    //         showToast('error', err.message);
    //     }
    // }, [updateAccountApiCall, fetchAccounts, showToast]);

    useFocusEffect(
        useCallback(() => {
            fetchAccounts();
        }, [])
    );

    return {
        accounts,
        isFetchingAccounts,
        error,
        fetchAccounts,
        // disconnectAccount,
        // updateAccountSettings,
    };
};

export default useGetBankAccounts;
