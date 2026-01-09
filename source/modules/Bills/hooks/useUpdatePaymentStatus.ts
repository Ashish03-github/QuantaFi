import { View, Text } from 'react-native';
import React from 'react';
import useApi from '../../../hooks/useApi';
import useToast from '../../../hooks/useToast';
import { BillCategories } from '../components/AddBills';
import { IBills } from '../types';
import { ISaveBillRes } from '../../../hooks/index.type';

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

const useUpdatePaymentStatus = (billId: string) => {
  const { loading: updatingPaymentInProgress, makeApiCall } = useApi({
    url: `/auth/bills/${billId}`,
    method: 'PUT',
  });
  const updatePaymentStatus = async (formData: IBillDetails) => {
    const { showToast } = useToast();
    const { response, error } = await makeApiCall<IBillDetails, ISaveBillRes>(formData);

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

  return { updatePaymentStatus };
};


export default useUpdatePaymentStatus;