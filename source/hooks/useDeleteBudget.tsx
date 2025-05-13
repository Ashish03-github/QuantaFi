import { View, Text } from 'react-native'
import React, { useCallback } from 'react'
import useApi from './useApi'
import useToast from './useToast'
import { useFocusEffect } from '@react-navigation/native'
import { IDeleteBudgetResponse } from './index.type'


interface IDeleteGoalRes{
  message:string;
  success:boolean;
}

interface IDeleteBudget {
  budgetId:string,
  categoryId:string
}


const useDeleteBudget = ({
    budgetId,
    categoryId
}:IDeleteBudget) => {
  // console.log({budgetId,categoryId})
  const { loading:isDeletingInProgress, makeApiCall } = useApi({
    url:`/auth/budgets/${budgetId}/categories/${categoryId}`,
    method:"DELETE"
  })
    const { showToast } = useToast()
    const deleteBudget = async (id:string='') =>{
      const { response, error } = await makeApiCall<undefined, IDeleteBudgetResponse>();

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

    return { deleteBudget, isDeletingInProgress }
}

export default useDeleteBudget