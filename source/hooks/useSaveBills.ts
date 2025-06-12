import {View, Text} from 'react-native';
import React from 'react';
import useApi from './useApi';
import useToast from './useToast';
import {BillCategories} from '../components/pages/Bills/AddBills';
import {IBills, ISaveBillRes} from './index.type';

interface IBillDetails {
  name: string;
  amount: string | number;
  dueDate: string;
  recurrence: string;
  category: string;
  paymentMethod: any;
  notes: string;
  status: string;
  daysBefore: string;
  // timeOfDay: string;
  type: string;
}

const useSaveBills = (billId?: string) => {
  // console.log("Bill Id =>",billId)
  const {loading, makeApiCall} = useApi({
    url: billId ? `/auth/bills/${billId}` : '/auth/bills',
    method: billId ? 'PUT' : 'POST',
  });

  const {showToast} = useToast();

  const saveBill = async (formData: IBillDetails) => {
    // console.log("FormData =>",formData)
    let {response, error} = await makeApiCall<IBillDetails, ISaveBillRes>(
      formData,
    );

    //console.log("Response =>",response)
    if (response?.success) {
      showToast('success', response.message);
    }

    if(response?.success && response.warning){
      showToast("warning",response.warning)
    }

    if (!response?.success && response?.message) {
      showToast('error', response.message);
    }
    if (error) {
      showToast('error', error.message);
    }

    return { response };
  };

  return {loading, saveBill};
};

export default useSaveBills;
