import { useEffect, useState } from 'react'
import useApi from '../../../hooks/useApi'
import { Transaction } from '../types';
import { transformTransactions } from '../utils/transactionTransformer';

export type RecentTransactionResponse = {
    success: boolean;
    itemId: string;
    institutionName: string;
    count: number;
    limit: number;
    transactions: RecentTransaction[];
};

export type RecentTransaction = {
    transactionId: string;
    accountId: string;
    amount: number;
    date: string;
    name: string;
    merchantName: string | null;
    category: string | null;
    pending: boolean;
    paymentChannel: 'online' | 'in store' | 'other';
    isExpense: boolean;
    isIncome: boolean;
    formattedAmount: string;
};

const useGetRecentTransactions = (initituitonId: string) => {
    const [recentTransactions, setRecentTransactions] = useState<Transaction[]>([])
    const [error, setError] = useState<string | null>(null);

    const { loading: isRecentTransactionLoading, makeApiCall: fetchRecentTransactionsApiCall } = useApi({
        url: `/plaid/transactions/recent/${initituitonId}?limit=5`,
        method: 'GET'
    })

    const getRecentTransactions = async () => {
        try {
            setError(null);
            const { response, error: apiError } = await fetchRecentTransactionsApiCall<undefined, RecentTransactionResponse>()
            if (response?.success && response.transactions) {
                const transformedTransactions = transformTransactions(response.transactions);
                setRecentTransactions(transformedTransactions)
            } else if (apiError) {
                setError(apiError.message || 'Failed to fetch recent transactions');
                setRecentTransactions([])
            }
        } catch (err: any) {
            setError(err.message || 'Failed to fetch recent transactions');
            setRecentTransactions([])
        }
    }

    useEffect(() => {
        if (initituitonId) {
            getRecentTransactions()
        }
    }, [initituitonId])

    return {
        isRecentTransactionLoading,
        recentTransactions,
        getRecentTransactions,
        error,
    }
}

export default useGetRecentTransactions