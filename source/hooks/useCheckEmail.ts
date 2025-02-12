import {View, Text} from 'react-native';
import React from 'react';
import useApi from './useApi';
import {IForgotPasswordReq, IForgotPasswordRes} from './index.type';
import useToast from './useToast';

const useCheckEmail = () => {
  const {loading: forgotPasswordLoading, makeApiCall} = useApi({
    url: '/auth/forgot-password',
    method: 'POST',
  });
  const {showToast} = useToast();

  const checkEmail = async (formData: IForgotPasswordReq) => {
    const {response, error} = await makeApiCall<
      IForgotPasswordReq,
      IForgotPasswordRes
    >(formData);

    if (response?.success) {
      // showToast(
      //   'success',
      //   'A verification code has been sent to your email address.',
      // );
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
  return {forgotPasswordLoading, checkEmail};
};

export default useCheckEmail;
