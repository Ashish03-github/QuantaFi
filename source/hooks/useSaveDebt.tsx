import {View, Text} from 'react-native';
import React from 'react';
import useApi from './useApi';
import useToast from './useToast';
import {BillCategories} from '../components/pages/Bills/AddBills';
import {DebtsResponse, IBills, ISaveBillRes} from './index.type';

interface DebtPayload {
    name: string;
    initialAmount: string | number;
    interestRate: string | number ;
    minimumPayment: string | number;
    dueDate: string;
    daysBefore: string;
    // timeOfDay: string;
    type: string;
  }

const useSaveDebt = (debtId?: string) => {
  const {loading, makeApiCall} = useApi({
    url: debtId ? `/auth/debts/update/${debtId}` : '/auth/add-debt',
    method: debtId ? 'PUT' : 'POST',
  });

  const {showToast} = useToast();

  const saveDebt = async (formData: DebtPayload) => {
    //console.log("Form Data =>",formData);
    
    let {response, error} = await makeApiCall<DebtPayload, DebtsResponse>(
      formData,
    );

    if (response?.success) {
      showToast('success', response.message);
    }

    if(response?.success && response?.warning){
      showToast('warning', response.warning)
    }

    if (!response?.success && response?.message) {
      showToast('error', response.message);
    }

    if (error) {
      showToast('error', error.message);
    }

    return { response };
  };

  return {loading, saveDebt};
};

export default useSaveDebt;
