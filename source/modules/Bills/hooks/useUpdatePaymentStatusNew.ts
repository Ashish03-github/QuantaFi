import React from 'react';
import useApi from '../../../hooks/useApi';
import { IBills } from '../types';
import useToast from '../../../hooks/useToast';
import analyticsService from '../../../utils/analytics';
import { ISaveBillRes } from '../../../hooks/index.type';

const useUpdatePaymentStatusNew = () => {
  const { showToast } = useToast();

  const { loading: updatePaymentStatusLoading, makeApiCall } = useApi({
    url: '/auth/bills',
    method: 'PUT',
  });
  const updatePaymentStatus = async (formData: IBills) => {

    const { response, error } = await makeApiCall<IBills, ISaveBillRes>(formData, `/auth/bills/${formData._id}`);

    if (response?.success) {
      showToast('success', response.message);

      if (formData.status === 'Paid') {
        analyticsService.logBillPaid(
          formData._id,
          formData.name,
          formData.amount,
          formData.paymentMethod || 'unknown'
        );
      }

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

  return { updatePaymentStatus, updatePaymentStatusLoading };
};

export default useUpdatePaymentStatusNew;
