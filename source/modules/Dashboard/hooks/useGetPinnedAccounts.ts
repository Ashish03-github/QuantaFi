import React, { useCallback, useState, useRef } from 'react';
import useApi from '../../../hooks/useApi';
import { useFocusEffect } from '@react-navigation/native';
import { useToast } from '../../../hooks';
import { InstitutionAccountWithBalance, InstitutionAccountsResponse } from '../../Plaid/types';

const useGetPinnedAccounts = () => {
    const [pinnedAccounts, setPinnedAccounts] = useState<InstitutionAccountWithBalance[]>([]);
    const [isInitialLoading, setIsInitialLoading] = useState(true);
    const hasLoadedOnce = useRef(false);
    const isFetchingRef = useRef(false);
    const { loading: isPinnedAccountsLoading, makeApiCall } = useApi({
        url: '/plaid/accounts/pinned',
        method: 'GET',
    });
    const { showToast } = useToast();

    const getPinnedAccounts = useCallback(async () => {
        if (isFetchingRef.current) {
            return;
        }

        if (!hasLoadedOnce.current) {
            setIsInitialLoading(true);
        }

        isFetchingRef.current = true;
        let { response, error } = await makeApiCall<undefined, InstitutionAccountsResponse>();
        isFetchingRef.current = false;

        if (response?.success && response.accounts) {
            // The response accounts already match InstitutionAccountWithBalance structure
            // Map to ensure all required fields are present with proper defaults
            const mappedAccounts: InstitutionAccountWithBalance[] = response.accounts.map(
                (account) => ({
                    accountId: account.accountId,
                    name: account.name,
                    type: account.type,
                    subtype: account.subtype,
                    mask: account.mask,
                    pinAccount: account.pinAccount ?? true, // Default to true for pinned accounts
                    balances: {
                        available: account.balances?.available ?? null,
                        current: account.balances?.current ?? 0,
                        limit: account.balances?.limit ?? null,
                        isoCurrencyCode: account.balances?.isoCurrencyCode ?? 'USD',
                        unofficialCurrencyCode: account.balances?.unofficialCurrencyCode ?? null,
                    },
                })
            );
            setPinnedAccounts(mappedAccounts);
            hasLoadedOnce.current = true;
            setIsInitialLoading(false);
        } else if (!response?.success && response?.message) {
            // showToast('error', response.message);
            setPinnedAccounts([]);
            hasLoadedOnce.current = true;
            setIsInitialLoading(false);
        } else if (error) {
            // showToast('error', error.message);
            setPinnedAccounts([]);
            hasLoadedOnce.current = true;
            setIsInitialLoading(false);
        }
    }, [makeApiCall]);

    useFocusEffect(
        useCallback(() => {
            getPinnedAccounts();
        }, [getPinnedAccounts])
    );

    return {
        pinnedAccounts,
        getPinnedAccounts,
        isPinnedAccountsLoading: isInitialLoading,
        hasLoadedOnce: hasLoadedOnce.current,
    };
};

export default useGetPinnedAccounts;

