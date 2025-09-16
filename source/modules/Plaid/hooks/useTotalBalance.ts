import { View, Text } from 'react-native';
import React from 'react';
import useAccountBalances from './useAccountBalances';

const useTotalBalance = () => {
    const { balances, loading, error } = useAccountBalances();

    const totalBalance = balances.reduce((total, balance) => {
        return total + (balance.current || 0);
    }, 0);

    const totalAvailableBalance = balances.reduce((total, balance) => {
        return total + (balance.available || balance.current || 0);
    }, 0);

    return {
        totalBalance,
        totalAvailableBalance,
        loading,
        error,
    };
};

export default useTotalBalance;
