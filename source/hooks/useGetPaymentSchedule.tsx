import {View, Text} from 'react-native';
import React, {useCallback} from 'react';
import useApi from './useApi';
import {Debt, DebtsResponse, PaymentSchedule, PaymentScheduleResponse } from './index.type';
import useToast from './useToast';
import {useFocusEffect} from '@react-navigation/native';

const useGetPaymentSchedule = () => {
  const [schedules, setSchedules] = React.useState<PaymentSchedule[]>();
  const {loading: isPaymentScheduleLoading, makeApiCall} = useApi({
    url: '/auth/payment-schedule',
    method: 'GET',
  });
  const {showToast} = useToast();

    const getPaymentSchedule = async () => {
        const {response, error} = await makeApiCall<undefined,PaymentScheduleResponse>();

        console.log("Payment Schedule ==>",response)

        if (response?.success) {
            setSchedules(response.schedule);
        }

        if (!response?.success && response?.message) {
            showToast('error', response.message);

            setSchedules(undefined);
        }
        if (error) {
            showToast('error', error.message);
            setSchedules(undefined);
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
        isPaymentScheduleLoading
    };
};

export default useGetPaymentSchedule;
