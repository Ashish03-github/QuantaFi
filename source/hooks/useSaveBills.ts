import { View, Text } from 'react-native'
import React from 'react'
import useApi from './useApi'
import useToast from './useToast'
import { BillCategories } from '../components/pages/Bills/AddBills'
import { ISaveBillRes } from './index.type'





interface IBillDetails {
    name: string,
    amount: string,
    dueDate: string,
    recurrence: "Monthly" | "Yearly" | "Quaterly" | "One-Time",
    category: string,
    paymentMethod: any,
    notes: string,
    status: string,
    daysBefore: string,
    timeOfDay: string,
    type: string
}

const useSaveBills = () => {
    const {loading, makeApiCall} = useApi({
      url:"/auth/bills",
      method:"POST"
    })

    const {showToast} = useToast();

    const saveBill = async (formData:IBillDetails) =>{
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