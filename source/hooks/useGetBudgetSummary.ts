import { View, Text } from 'react-native'
import React, { useCallback } from 'react'
import useApi from './useApi'
import { BudgetDataset, BudgetTrendResponse, CategoryExpenditure, CategoryExpenditureResponse } from './index.type'
import useToast from './useToast'
import { useFocusEffect } from '@react-navigation/native'

const useGetBudgetSummary = (month = 'monthly', year = new Date().getFullYear()) => {

    const [ budgetSummary, setBudgetSummary] = React.useState<CategoryExpenditure[]>([])
    const { loading:isBudgetSummaryLoading, makeApiCall } = useApi({
        url:`/auth/category-wise-spent?month=${month}&year=${year}`,
        method:"GET"
    })

    const {showToast} = useToast();
    const getBudgetSummary = async () =>{
        let { response, error } = await makeApiCall<undefined, CategoryExpenditureResponse>()
        if(response?.success) {
            setBudgetSummary(response.data)
        }

        if (!response?.success && response?.message) {
            showToast('error', response.message);
            setBudgetSummary([]);
        }

        if (error) {
            showToast('error', error.message);
            setBudgetSummary([]);
        }
    }

    useFocusEffect(
        useCallback(()=>{
            getBudgetSummary()
        },[month])
    )
  
    return {
        budgetSummary,
        getBudgetSummary,
        isBudgetSummaryLoading,
    }
}


export default useGetBudgetSummary