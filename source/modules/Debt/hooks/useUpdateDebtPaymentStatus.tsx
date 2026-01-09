import React from 'react';
import useApi from '../../../hooks/useApi';
import {ISaveBillRes} from '../../../hooks/index.type';
import useToast from '../../../hooks/useToast';
import analyticsService from '../../../utils/analytics';
import {Debt} from '../types';

const useUpdateDebtPaymentStatus = (debtId?: string) => {
  const {loading: updatePaymentStatusLoading, makeApiCall} = useApi({
    url: `/auth/pay/${debtId}`,
    method: 'POST',
  });
  const {showToast} = useToast();

  const updateDebtPaymentStatus = async (formData: Debt) => {
    const {response, error} = await makeApiCall<Debt, ISaveBillRes>(formData);

    if (response?.success) {
      showToast('success', response.message);
      analyticsService.logDebtPaymentMade(
        debtId || '',
        formData.minimumPayment,
        formData.type || 'not available',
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
