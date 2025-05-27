import { View, Text } from 'react-native'
import React from 'react'
import useApi from './useApi'
import useToast from './useToast'
import { useFocusEffect } from '@react-navigation/native'


interface IDeleteGoalRes{
  message:string;
  success:boolean;
}

const useDeleteExpenses = (expenseId:string) => {
  const { loading:isDeletingInProgress, makeApiCall } = useApi({
    url:`/auth/expense/${expenseId}`,
    method:"DELETE"
  })
    const { showToast } = useToast()
    const deleteExpense = async () =>{
      const { response, error } = await makeApiCall<undefined, IDeleteGoalRes>();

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

    return { deleteExpense, isDeletingInProgress }
}

export default useDeleteExpenses