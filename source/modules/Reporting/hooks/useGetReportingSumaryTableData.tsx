import {View, Text} from 'react-native';
import React, {useCallback} from 'react';
import useApi from '../../../hooks/useApi';
import { MonthlySummary, ReportingSummaryResponse} from '../types';
import useToast from '../../../hooks/useToast';
import {useFocusEffect} from '@react-navigation/native';


const initialState = {
    _id: '',
    createdAt: '',
    email: '',
    firstName: '',
    lastName: '',
    phoneNumber: '',
    password: '',
    notificationMethods: []
}

const useGetReportingSumaryTableData = (startDate:string, endDate:string) => {
    const [sumaryData, setSumaryData] = React.useState<MonthlySummary[]>();

    const {loading: isSumaryLoading, makeApiCall} = useApi({
        url: `/auth/trends/monthly-summary?startDate=${startDate}&endDate=${endDate}`,
        method: 'GET',
    });

    const {showToast} = useToast();

    const getSumaryTableData = async () => {
        const {response, error} = await makeApiCall<MonthlySummary, ReportingSummaryResponse>();
        if (response?.success) {
            setSumaryData(response.summary);
        }

        if (!response?.success && response?.message) {
            setSumaryData(undefined);
        }

        if (error) {
            setSumaryData(undefined);
        }
    };

    useFocusEffect(
        useCallback(() => {
            getSumaryTableData();
        }, [startDate,endDate]),
    );

    return {  
        sumaryData, 
        isSumaryLoading,
        getSumaryTableData, 
    };
};


export default useGetReportingSumaryTableData;
