import {View, Text} from 'react-native';
import React from 'react';
import useApi from './useApi';
import {IRegisterAccountReq, IRegisterAccountRes} from './index.type';
import useToast from './useToast';

const useRegisterAccount = () => {
  const {loading: registerAccountLoading, makeApiCall} = useApi({
    url: '/auth/register',
    method: 'POST',
  });
  const {showToast} = useToast();

  const registerAccount = async (formData: IRegisterAccountReq) => {
    const {response, error} = await makeApiCall<
      IRegisterAccountReq,
      IRegisterAccountRes
    >(formData);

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
  return {registerAccountLoading, registerAccount};
};

export default useRegisterAccount;
