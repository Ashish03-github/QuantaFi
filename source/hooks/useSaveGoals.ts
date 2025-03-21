import { View, Text } from 'react-native'
import React, { useState } from 'react'
import useApi from './useApi'
import { IActiveGoals, IActiveGoalsRes, ISaveGoalsRes } from './index.type'
import useToast from './useToast'

interface IGoalsData{
    targetAmount: string | number
    targetMonth: string
    targetYear: string
    category: string
}
const useSaveGoals = (id?:string) => {
    let { loading, makeApiCall } = useApi({
        url: id? `/auth/savings-goals/${id}` : "/auth/savings-goals",
        method:id ? "PUT" : "POST"
    })

    const saveGoals = async (data:IGoalsData) =>{
        let { response, error } = await makeApiCall<IGoalsData,ISaveGoalsRes>(data)
        console.log(response)
        const { showToast } = useToast()
        if (response?.success) {
            showToast('success', response.message);
            return response;
        }
      
        if (!response?.success && response?.message) {
        showToast('error', response.message);
        return response;
        }

        if (error) {
        showToast('error', error.message);
        }
       
    }

    return { loading, saveGoals }
}

export default useSaveGoals