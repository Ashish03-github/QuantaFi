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

const useSaveBills = (formData?:IBillDetails, billId?:string|undefined) => {
      const { loading, makeApiCall } = useApi({
        url: billId ? `/auth/bills/${billId}` : "/auth/bills",
        method: billId ? "PUT" : "POST"
      });

    const {showToast} = useToast();

    const saveBill = async (formData:IBills) =>{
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

  return { loading, saveBill, }
}

export default useSaveBills