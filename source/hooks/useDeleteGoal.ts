import { View, Text } from 'react-native'
import React from 'react'
import useApi from './useApi'
import useToast from './useToast'
import { useFocusEffect } from '@react-navigation/native'
import analyticsService from '../utils/analytics'


interface IDeleteGoalRes{
  message:string;
  success:boolean;
}

const useDeleteGoal = () => {
  const { loading:isDeletingInProgress, makeApiCall } = useApi({
    url:`/auth/savings-goals`,
    method:"DELETE"
  })
    const { showToast } = useToast()
    const deleteGoal = async (id:string='') =>{
      const { response, error } = await makeApiCall<undefined, IDeleteGoalRes>(undefined, `/auth/savings-goals/${id}`);

      if (response?.success) {
        showToast('success', response.message);
        
        // Track analytics for goal deletion
        if (id) {
          await analyticsService.logGoalDeleted(id);
        }
      }
    
      if (!response?.success && response?.message) {
        showToast('error', response.message);
      }

      if (error) {
        showToast('error', error.message);
      }

        return { response, isDeletingInProgress }
    }

    return { deleteGoal,isDeletingInProgress }
}

export default useDeleteGoal