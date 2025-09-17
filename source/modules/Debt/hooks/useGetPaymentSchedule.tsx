import {View, Text} from 'react-native';
import React, {useCallback} from 'react';
import useApi from '../../../hooks/useApi';
import {Debt, DebtsResponse, PaymentSchedule, PaymentScheduleResponse } from '../types';
import useToast from '../../../hooks/useToast';
import {useFocusEffect} from '@react-navigation/native';

const useGetPaymentSchedule = () => {
  const [schedules, setSchedules] = React.useState<PaymentSchedule[]>([]);
  const {loading: isPaymentScheduleLoading, makeApiCall} = useApi({
    url: '/auth/payment-schedule',
    method: 'GET',
  });
  const {showToast} = useToast();

    const getPaymentSchedule = async () => {
        const {response, error} = await makeApiCall<undefined,PaymentScheduleResponse>();
        if (response?.success) {
            setSchedules(response.schedule);
        }

        if (!response?.success && response?.message) {
            setSchedules([]);
        }
        if (error) {
            setSchedules([]);
        }
    };

    useFocusEffect(
        useCallback(() => {
            getPaymentSchedule();
        }, []),
    );

  return {
        schedules,
        getPaymentSchedule,
        isPaymentScheduleLoading,
    };
};

export default useGetPaymentSchedule;
