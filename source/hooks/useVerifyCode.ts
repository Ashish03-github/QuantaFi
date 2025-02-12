import {View, Text} from 'react-native';
import React from 'react';
import useApi from './useApi';
import {IVerifyCodeReq, IForgotPasswordRes} from './index.type';
import useToast from './useToast';

const useVerifyCode = () => {
  const {loading: verifyCodeLoading, makeApiCall} = useApi({
    url: '/auth/verify-otp',
    method: 'POST',
  });
  const {showToast} = useToast();

  const verifyCode = async (formData: IVerifyCodeReq) => {
    const {response, error} = await makeApiCall<
      IVerifyCodeReq,
      IForgotPasswordRes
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
  return {verifyCodeLoading, verifyCode};
};

export default useVerifyCode;
