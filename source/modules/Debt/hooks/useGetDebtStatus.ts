import { View, Text } from 'react-native';
import React, { useCallback, useState } from 'react';
import useApi from '../../../hooks/useApi';
import { useFocusEffect } from '@react-navigation/native';
import useToast from '../../../hooks/useToast';
import {
    DebtSummary,
    DebtMethodInfo,
    DebtSummaryResponse,
    DebtComparisonResponse,
    DebtStatus,
    DebtStatusResponse,
} from '../types';

const useGetDebtStatus = () => {
    const [ debtStatus, setDebtStatus] = useState<DebtStatusResponse>();
    const { loading:isDebtStatusLoading, makeApiCall } = useApi({
        url:'/auth/debt/summary',
        method:'GET',
    });
    const { showToast } = useToast();

    const getDebtStatus = async () =>{
        let { response, error } = await makeApiCall<undefined,DebtStatusResponse>();
        if (response?.success) {
            setDebtStatus(response);
          }

        if (!response?.success && response?.message) {
            // showToast('error', response.message);
            setDebtStatus(undefined);
        }
        if (error) {
            // showToast('error', error.message);
            setDebtStatus(undefined);
        }
    };

    useFocusEffect(
        useCallback(()=>{
            getDebtStatus();
        },[])
    );

    return {
        debtStatus,
        getDebtStatus,
        isDebtStatusLoading,
    };
};

export default useGetDebtStatus;
