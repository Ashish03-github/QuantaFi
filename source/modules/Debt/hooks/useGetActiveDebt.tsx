import {View, Text} from 'react-native';
import React, {useCallback} from 'react';
import useApi from '../../../hooks/useApi';
import {Debt, DebtsResponse } from '../types';
import useToast from '../../../hooks/useToast';
import {useFocusEffect} from '@react-navigation/native';

const useGetActiveDebt = () => {
  const [activeDebt, setActiveDebt] = React.useState<Debt[]>([]);
  const {loading: isActiveDebtLoading, makeApiCall} = useApi({
    url: '/auth/debts/active',
    method: 'GET',
  });

    const getActiveDebts = async () => {
        const {response, error} = await makeApiCall<undefined,DebtsResponse>();

        if (response?.success) {
            setActiveDebt(response.debts);
        }

        if (!response?.success && response?.message) {
            setActiveDebt([]);
        }
        if (error) {
            setActiveDebt([]);
        }
    };

    useFocusEffect(
        useCallback(() => {
            getActiveDebts();
        }, []),
    );

  return {
        activeDebt,
        getActiveDebts,
        isActiveDebtLoading,
    };
};

export default useGetActiveDebt;
