import {View, Text} from 'react-native';
import React, {useCallback} from 'react';
import useApi from './useApi';
import {RecentExpense, RecentExpensesResponse, UserProfile, UserProfileResponse} from './index.type';
import useToast from './useToast';
import {useFocusEffect} from '@react-navigation/native';

const useGetRecentExpenses = () => {
    const [recentExpenses, setResetExpenses] = React.useState<RecentExpense[]>();

    const {loading: isRecentExpenseLoading, makeApiCall} = useApi({
        url: `/auth/expense/recent`,
        method: 'GET',
    });

    const { showToast } = useToast();

    const getRecentExpenses = async () => {
        const {response, error} = await makeApiCall<undefined, RecentExpensesResponse>();

        if (response?.success) {
            setResetExpenses(response.expenses);
        }

        if (!response?.success && response?.message) {
            setResetExpenses(undefined);
        }

        if (error) {
            setResetExpenses(undefined);
        }
    };

    useFocusEffect(
        useCallback(() => {
            getRecentExpenses();
        }, []),
    );

    return {  
        recentExpenses, 
        getRecentExpenses, 
        isRecentExpenseLoading
    };
};

export default useGetRecentExpenses;