import { View, Text } from 'react-native';
import React, { useCallback } from 'react';
import useApi from '../../../hooks/useApi';
import { NextUpcomingBill, NextUpcomingBillResponse } from '../types';
import useToast from '../../../hooks/useToast';
import { useFocusEffect } from '@react-navigation/native';

const useGetNextUpcomingBills = () => {
    const [comingBill, setComingBill] = React.useState<NextUpcomingBill[]>([]);

    const { loading: isComingBillLoading, makeApiCall } = useApi({
        url: '/auth/bills/next-upcoming',
        method: 'GET',
    });

    const { showToast } = useToast();

    const getNextUpcomingBill = async () => {
        const { response, error } = await makeApiCall<undefined, NextUpcomingBillResponse>();

        if (response?.success) {
            setComingBill(response.upcomingBills);
        }

        if (!response?.success && response?.message) {
            setComingBill([]);
        }

        if (error) {
            setComingBill([]);
        }
    };

    useFocusEffect(
        useCallback(() => {
            getNextUpcomingBill();
        }, []),
    );

    return {
        comingBill,
        isComingBillLoading,
        getNextUpcomingBill,
    };
};

export default useGetNextUpcomingBills;
