import { View, Text } from 'react-native'
import React, { useCallback, useEffect, useState } from 'react'
import useApi from '../../../hooks/useApi'
import { useFocusEffect } from '@react-navigation/native';
import { Transaction } from '../types';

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

// Transform RecentTransaction to Transaction type for UI compatibility
const transformRecentTransactionToTransaction = (recentTx: RecentTransaction): Transaction => {
    return {
        transactionId: recentTx.transactionId,
        accountId: recentTx.accountId,
        amount: recentTx.amount,
        date: recentTx.date,
        name: recentTx.name,
        merchantName: recentTx.merchantName,
        category: recentTx.category,
        subcategory: recentTx.category ? [recentTx.category] : [],
        pending: recentTx.pending,
        paymentChannel: recentTx.paymentChannel,
        location: {
            address: null,
            city: null,
            region: null,
            postalCode: null,
            country: null,
            lat: null,
            lon: null,
        },
        personalFinanceCategory: {
            primary: recentTx.category || 'Other',
            detailed: recentTx.category || 'Other',
        },
        isExpense: recentTx.isExpense,
        isIncome: recentTx.isIncome,
        formattedAmount: recentTx.formattedAmount,
        categoryString: recentTx.category || 'Other',
    };
};

const useGetRecentTransactions = (initituitonId: string) => {
    console.log("Intitution Id =>", initituitonId)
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
            console.log(response)
            if (response?.success && response.transactions) {
                const transformedTransactions = response.transactions.map(transformRecentTransactionToTransaction);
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