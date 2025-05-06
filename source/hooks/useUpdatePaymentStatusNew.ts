import React from 'react';
import useApi from './useApi';
import {ISaveBillRes, IBills} from './index.type';
import useToast from './useToast';

const useUpdatePaymentStatusNew = (billId?: string) => {
  const {loading: updatePaymentStatusLoading, makeApiCall} = useApi({
    url: `/auth/bills/${billId}`,
    method: 'PUT',
  });
  const {showToast} = useToast();

  const updatePaymentStatus = async (formData: IBills) => {
    const {response, error} = await makeApiCall<IBills, ISaveBillRes>(formData);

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

  // useFocusEffect(React.useCallback(() => {
  //   updatePaymentStatus();
  // }, [billId]));

  return {updatePaymentStatusLoading, updatePaymentStatus};
};

export default useUpdatePaymentStatusNew;
