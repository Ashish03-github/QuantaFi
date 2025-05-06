import {View, Text} from 'react-native';
import React from 'react';
import useApi from './useApi';
import useToast from './useToast';
import {BillCategories} from '../components/pages/Bills/AddBills';
import {DebtsResponse, IBills, ISaveBillRes} from './index.type';

interface DebtPayload {
    name: string;
    initialAmount: string;
    interestRate: string;
    minimumPayment: string;
    dueDate: string;
    daysBefore: string;
    timeOfDay: string;
    type: string;
  }

const useSaveDebt = (debtId?: string) => {
  const {loading, makeApiCall} = useApi({
    url: debtId ? `/auth/debts/update/${debtId}` : '/auth/add-debt',
    method: debtId ? 'PUT' : 'POST',
  });

  const {showToast} = useToast();

  const saveDebt = async (formData: DebtPayload) => {
    let {response, error} = await makeApiCall<DebtPayload, DebtsResponse>(
      formData,
    );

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

  return {loading, saveDebt};
};

export default useSaveDebt;
