/**
 * useAccountBalances Hook - UI Only (No API calls)
 * Manages account balance state for UI display
 */

import { useCallback, useState } from 'react';
import { AccountBalance, PlaidError, SyncStatus } from '../types';

const useAccountBalances = () => {
    const [balances, setBalances] = useState<AccountBalance[]>([]);
    const [error, setError] = useState<PlaidError | null>(null);
    const [lastUpdated, setLastUpdated] = useState<string | undefined>();
    const [syncStatus, setSyncStatus] = useState<SyncStatus>('idle');
    const [loading, setLoading] = useState(false);

    /**
     * Fetch balances - UI only, no API call
     */
    const fetchBalances = useCallback(async (accountIds?: string[]) => {
        // UI only - implement actual API call in your backend integration
        setLoading(false);
        setSyncStatus('idle');
    }, []);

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
     * Refresh balance for a specific account
     */
    const refreshBalance = useCallback(async (accountId: string) => {
        // UI only - implement actual API call in your backend integration
    }, []);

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
