import React from 'react';
import useApi from './useApi';
import {ISaveBillRes, IBills} from './index.type';
import useToast from './useToast';
import analyticsService from '../utils/analytics';

const useUpdateDebtPaymentStatus = (debtId?: string) => {
  const {loading: updatePaymentStatusLoading, makeApiCall} = useApi({
    url: `/auth/pay/${debtId}`,
    method: 'POST',
  });
  const {showToast} = useToast();

  const updateDebtPaymentStatus = async (formData: IBills) => {
    const {response, error} = await makeApiCall<IBills, ISaveBillRes>(formData);

    if (response?.success) {
      showToast('success', response.message);
      analyticsService.logDebtPaymentMade(
        debtId || '',
        formData.amount,
        formData.paymentMethod || 'not available',
      );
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

  // useFocusEffect(React.useCallback(() => {
  //   updatePaymentStatus();
  // }, [billId]));

  return {updatePaymentStatusLoading, updateDebtPaymentStatus};
};

export default useUpdateDebtPaymentStatus;
