import {View, Text} from 'react-native';
import React from 'react';
import useApi from './useApi';
import useToast from './useToast';
import {BillCategories} from '../components/pages/Bills/AddBills';
import {IBills, ISaveBillRes} from './index.type';

export interface IBillDetails {
  name: string;
  amount: string | number;
  dueDate: string;
  recurrence: string;
  category: string;
  paymentMethod: any;
  notes: string;
  status: string;
  daysBefore: string;
  timeOfDay: string;
  type: string;
}

export const useUpdatePaymentStatus = (billId:string) =>{
    const {loading:updatingPaymentInProgress, makeApiCall } = useApi({
      url: `/auth/bills/${billId}`,
      method: 'PUT',
    });
    console.log("Bill Id ===>",billId)
    const updatePaymentStatus = async (formData: IBillDetails) => {
      const { showToast } = useToast();
      const { response, error } = await makeApiCall<IBillDetails, ISaveBillRes>(formData);
  
      console.log("response",response)
  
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
    };

    return { updatePaymentStatus }
}

