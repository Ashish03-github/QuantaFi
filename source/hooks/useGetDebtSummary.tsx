import { View, Text } from 'react-native'
import React, { useCallback, useState } from 'react'
import useApi from './useApi'
import { useFocusEffect } from '@react-navigation/native'
import useToast from './useToast'
import { DebtSummary, DebtSummaryResponse } from './index.type'

const useGetDebtSummary = () => {
    const [summary, setSummary] = useState<DebtSummary>()
    const { loading:isDebtSummaryLoading, makeApiCall } = useApi({
        url:"/auth/debt/summary",
        method:"GET"
    })
    const { showToast } = useToast()

    const getDebtSummary = async () =>{
        let { response, error } = await makeApiCall<DebtSummary,DebtSummaryResponse>()
        // console.log("response summary ==>",response)
        if (response?.success) {
            setSummary(response.summary);
          }
      
        if (!response?.success && response?.message) {
            showToast('error', response.message);
            setSummary(undefined);
        }
        if (error) {
            showToast('error', error.message);
            setSummary(undefined);
        }
    }

    useFocusEffect(
        useCallback(()=>{
            getDebtSummary()
        },[])
    )

    return {
        isDebtSummaryLoading,
        summary,
        getDebtSummary
    }
}

export default useGetDebtSummary