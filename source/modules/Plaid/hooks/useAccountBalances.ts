/**
 * useAccountBalances Hook - Fetch account balances from API
 * Manages account balance state and fetches data from backend
 */

import { useCallback, useState } from 'react';
import { AccountBalance, PlaidError, SyncStatus, PlaidBalanceResponse } from '../types';
import useApi from '../../../hooks/useApi';
import useToast from '../../../hooks/useToast';

const useAccountBalances = () => {
    const [balances, setBalances] = useState<AccountBalance[]>([]);
    const [error, setError] = useState<PlaidError | null>(null);
    const [lastUpdated, setLastUpdated] = useState<string | undefined>();
    const [syncStatus, setSyncStatus] = useState<SyncStatus>('idle');
    const [loading, setLoading] = useState(false);

    const { makeApiCall } = useApi({
        url: '/plaid/balances',
        method: 'GET',
    });

    const { showToast } = useToast();

    /**
     * Fetch balances from API for a specific institution
     */
    const fetchBalances = useCallback(async (institutionId: string) => {
        try {
            setLoading(true);
            setSyncStatus('syncing');
            setError(null);

            // Use overrideUrl parameter to dynamically set the institution ID
            const { response, error: apiError } = await makeApiCall<undefined, PlaidBalanceResponse>(
                undefined,
                `/plaid/balances/${institutionId}`
            );

            // console.log("Response")


            if (response?.success && response.balances) {
                setBalances(response.balances);
                setLastUpdated(new Date().toISOString());
                setSyncStatus('success');
            }

            if (apiError) {
                const plaidError: PlaidError = {
                    errorType: 'API_ERROR',
                    errorCode: 'FETCH_BALANCES_ERROR',
                    errorMessage: apiError.message,
                };
                setError(plaidError);
                setSyncStatus('error');
                showToast('error', apiError.message);
                setBalances([]);
            }
        } catch (err: any) {
            const plaidError: PlaidError = {
                errorType: 'API_ERROR',
                errorCode: 'FETCH_BALANCES_ERROR',
                errorMessage: err.message || 'Failed to fetch balances',
            };
            setError(plaidError);
            setSyncStatus('error');
            showToast('error', err.message || 'Failed to fetch balances');
            setBalances([]);
        } finally {
            setLoading(false);
        }
    }, [makeApiCall, showToast]);

    /**
     * Get balance for a specific account
     */
    const getBalanceForAccount = useCallback((accountId: string): AccountBalance | null => {
        return balances.find(b => b.accountId === accountId) || null;
    }, [balances]);

    /**
     * Calculate total balance across all accounts
     */
    const getTotalBalance = useCallback((): number => {
        return balances.reduce((total, balance) => {
            return total + (balance.current || 0);
        }, 0);
    }, [balances]);

    /**
     * Calculate total available balance
     */
    const getTotalAvailable = useCallback((): number => {
        return balances.reduce((total, balance) => {
            return total + (balance.available || balance.current || 0);
        }, 0);
    }, [balances]);

    /**
     * Refresh balance for a specific account by fetching all balances for its institution
     */
    const refreshBalance = useCallback(async (institutionId: string) => {
        await fetchBalances(institutionId);
    }, [fetchBalances]);

    return {
        balances,
        loading,
        error,
        fetchBalances,
        getBalanceForAccount,
        getTotalBalance,
        getTotalAvailable,
        refreshBalance,
        lastUpdated,
        syncStatus,
    };
};

export default useAccountBalances;
