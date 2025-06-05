import { View, Text } from 'react-native'
import React from 'react'
import useApi from './useApi'
import useToast from './useToast'
import { useFocusEffect } from '@react-navigation/native'
import { SnoozeResponse } from './index.type'


interface IDeleteGoalRes{
  message:string;
  success:boolean;
}

interface SnoozePayload {
    reminderId:string,
    days: number,
    //timeOfDay: string
}

const useSnoozeReminder = () => {
    const { loading:isSnoozing, makeApiCall } = useApi({
        url:`/auth/snooze`,
        method:"PUT"
    })
    const { showToast } = useToast()

    const snoozeReminder = async (formData:SnoozePayload) =>{
    
        console.log("REMINDER PAYLOAD =>",formData);
        
        const { response, error } = await makeApiCall<{days:number}, SnoozeResponse>({days:1}, `/auth/snooze/${formData.reminderId}`);

        console.log("response",response)
        //   if (response?.success) {
        //     showToast('success', response.message);
        //   }
        
        //   if (!response?.success && response?.message) {
        //     showToast('error', response.message);
        //   }

        //   if (error) {
        //     showToast('error', error.message);
        //   }

        //     return { response, isSnoozing }
    }

    return { snoozeReminder, isSnoozing }
}

export default useSnoozeReminder