import { View, Text } from 'react-native'
import React, { useCallback, useState } from 'react'
import useApi from './useApi'
import { BudgetDataset, BudgetTrendResponse, CategoryExpenseResponse } from './index.type'
import useToast from './useToast'
import { useFocusEffect } from '@react-navigation/native'

const useGetActualVsProjectedChartData = (category:string = "") => {

    const [actualVsProjectedExpenseChartData, setActualVsProjectedExpenseChartData] = React.useState<CategoryExpenseResponse>()
    const [xAxisData,setxAxisData] = useState<string[]>([])
    const { loading:actualVsProjectedExpenseChartLoading, makeApiCall } = useApi({
        url:`/auth/trends/actual-vs-projected?months=6&categories=${category}`,
        method:"GET"
    })

    const {showToast} = useToast();

    const getActualVsProjectedExpenseChartData = async () =>{
        let { response, error } = await makeApiCall<undefined, CategoryExpenseResponse>()
        console.log("Response =>",response);
        
        if(response?.success) {
            setxAxisData(response.chartConfig.xAxisData)
            setActualVsProjectedExpenseChartData(response)
        }

        if (!response?.success && response?.message) {
            showToast('error', response.message);
            setxAxisData([])
            setActualVsProjectedExpenseChartData(undefined);
        }

        if (error) {
            showToast('error', error.message);
            setxAxisData([])
            setActualVsProjectedExpenseChartData(undefined);
        }
    }

    useFocusEffect(
        useCallback(()=>{
            getActualVsProjectedExpenseChartData()
        },[])
    )
  
    return {
        xAxisData,
        actualVsProjectedExpenseChartData,
        getActualVsProjectedExpenseChartData,
        actualVsProjectedExpenseChartLoading,
    }
}

export default useGetActualVsProjectedChartData