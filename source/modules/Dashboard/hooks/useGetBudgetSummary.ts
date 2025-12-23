import React, { useCallback } from 'react';
import useApi from '../../../hooks/useApi';
import { CategoryExpenditure, CategoryExpenditureResponse } from '../types';
import { useToast } from '../../../hooks';
import { useFocusEffect } from '@react-navigation/native';

const useGetBudgetSummary = (month = new Date().toLocaleString('default', { month: 'long' }), year = new Date().getFullYear()) => {
    const [budgetSummary, setBudgetSummary] = React.useState<CategoryExpenditure[]>([]);
    const { loading: isBudgetSummaryLoading, makeApiCall } = useApi({
        url: `/auth/category-wise-spent?month=${month}&year=${year}`,
        method: 'GET',
    });

    const { showToast } = useToast();
    const getBudgetSummary = async () => {
        let { response, error } = await makeApiCall<undefined, CategoryExpenditureResponse>();
        if (response?.success) {
            setBudgetSummary(response.data);
        }

        if (!response?.success && response?.message) {
            setBudgetSummary([]);
        }

        if (error) {
            setBudgetSummary([]);
        }
    };

    useFocusEffect(
        useCallback(() => {
            getBudgetSummary();
        }, [month])
    );

    return {
        budgetSummary,
        getBudgetSummary,
        isBudgetSummaryLoading,
    };
};

export default useGetBudgetSummary;
