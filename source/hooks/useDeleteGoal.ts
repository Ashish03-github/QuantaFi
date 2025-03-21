import { View, Text } from 'react-native'
import React from 'react'
import useApi from './useApi'
import useToast from './useToast'
import { useFocusEffect } from '@react-navigation/native'



const useDeleteGoal = () => {
    const { showToast } = useToast()
    const deleteGoal = async (id:string) =>{
        const { loading:isDeletingInProgress, makeApiCall } = useApi({
            url:`/auth/savings-goals/${id}`,
            method:"DELETE"
        })
        let { response, error } = await makeApiCall()
        console.log("Delete Response ===>",response)

        if (response?.success) {
            showToast('success', response.message);
          }
      
          if (!response?.success && response?.message) {
            showToast('error', response.message);
      
          }
          if (error) {
            showToast('error', error.message);
          }

        return { response, isDeletingInProgress }
    }

    return { deleteGoal }
}

export default useDeleteGoal