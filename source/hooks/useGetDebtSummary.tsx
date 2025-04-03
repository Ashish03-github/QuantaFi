import { View, Text } from 'react-native'
import React, { useCallback, useState } from 'react'
import useApi from './useApi'
import { useFocusEffect } from '@react-navigation/native'
import useToast from './useToast'
import { DebtSummary, DebtSummaryResponse } from './index.type'

const useGetDebtSummary = () => {
    const [summary, setSummary] = useState<DebtSummary>()
    const { showToast } = useToast()
    const { loading:isDebtSummaryLoading, makeApiCall } = useApi({
        url:"/auth/debt/summary",
        method:"GET"
    })

    const getDebtSummary = async () =>{
        let { response, loading, error } = await makeApiCall<undefined,DebtSummaryResponse>()

        if (response?.success) {
            // console.log("response summary ==>",response)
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