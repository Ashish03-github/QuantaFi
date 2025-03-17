import { View, Text } from 'react-native'
import React from 'react'
import useApi from './useApi'
import useToast from './useToast'
import { BillCategories } from '../components/pages/Bills/AddBills'
import { IBills, ISaveBillRes } from './index.type'

interface IBillDetails {
    name: string,
    amount: string | number,
    dueDate: string,
    recurrence: string,
    category: string,
    paymentMethod: any,
    notes: string,
    status: string,
    daysBefore: string,
    timeOfDay: string,
    type: string
}

const useUpdatePaymentStatus = (billId:string) => {
    const { loading, makeApiCall } = useApi({
    url: `/api/auth/bills/${billId}`,
    method: "PUT"
    });

    const {showToast} = useToast();

    const updatePaymentStatus = async (formData:IBills,billId:string) =>{
        let { response, error } = await makeApiCall<IBillDetails,ISaveBillRes>(formData)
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

  return { loading, updatePaymentStatus, }
}

export default useUpdatePaymentStatus