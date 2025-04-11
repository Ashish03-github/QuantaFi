import { View, Text } from 'react-native'
import React, { useCallback, useState } from 'react'
import useApi from './useApi'
import { useFocusEffect } from '@react-navigation/native'
import useToast from './useToast'
import { DebtComparisonResponse, DebtMethodInfo, DebtSummary, DebtSummaryResponse } from './index.type'

const useGetDebtComparision = () => {
    const [comparisonData, setComparisionData] = useState<DebtComparisonResponse>()
    const { loading:isDebtComparisionLoading, makeApiCall } = useApi({
        url:"/auth/debt/comparison",
        method:"GET"
    })
    const { showToast } = useToast()

    const getDebtComparision = async () =>{
        let { response, error } = await makeApiCall<DebtMethodInfo,DebtComparisonResponse>()
        // console.log("response summary ==>",response)
        if (response?.success) {
            setComparisionData(response);
          }
      
        if (!response?.success && response?.message) {
            showToast('error', response.message);
            setComparisionData(undefined);
        }
        if (error) {
            showToast('error', error.message);
            setComparisionData(undefined);
        }
    }

    useFocusEffect(
        useCallback(()=>{
            getDebtComparision()
        },[])
    )

    return {
        comparisonData,
        getDebtComparision,
        isDebtComparisionLoading
    }
}

export default useGetDebtComparision