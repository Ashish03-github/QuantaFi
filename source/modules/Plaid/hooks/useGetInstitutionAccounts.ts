import { useCallback, useState } from 'react';
import { InstitutionAccountWithBalance, InstitutionAccountsResponse } from '../types';
import useApi from '../../../hooks/useApi';
import useToast from '../../../hooks/useToast';
import { useFocusEffect } from '@react-navigation/native';

interface UseGetInstitutionAccountsProps {
    itemId?: string;
    // autoFetch?: boolean;
}

const useGetInstitutionAccounts = (itemId = '') => {
    const [accounts, setAccounts] = useState<InstitutionAccountWithBalance[]>([]);
    const [lastSyncAt, setLastSyncAt] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    const { loading: isFetchingAccounts, makeApiCall: fetchAccountsApiCall } = useApi({
        url: `/plaid/balances/${itemId}`,
        method: 'GET',
    });

    const { showToast } = useToast();

    const fetchAccounts = useCallback(async () => {
        if (!itemId) {
            console.log('No itemId provided, skipping fetch');
            return;
        }

        try {
            setError(null);

            const { response, error } = await fetchAccountsApiCall<undefined, InstitutionAccountsResponse>();
            if (response?.success && response.accounts) {
                setAccounts(response.accounts);
                setLastSyncAt(response.lastSyncAt);
            }

            if (error) {
                setError(error.message);
                showToast('error', error.message);
                setAccounts([]);
                setLastSyncAt(null);
            }
        } catch (err: any) {
            setError(err.message);
            showToast('error', err.message);
            setAccounts([]);
            setLastSyncAt(null);
        }
    }, [itemId, fetchAccountsApiCall, showToast]);

    useFocusEffect(
        useCallback(() => {
            if (itemId) {
                fetchAccounts();
            }
        }, [itemId])
    );

    return {
        accounts,
        lastSyncAt,
        isFetchingAccounts,
        error,
        fetchAccounts,
    };
};

export default useGetInstitutionAccounts;

