import {View, Text} from 'react-native';
import React from 'react';
import useApi from './useApi';
import {IResetPasswordReq, IForgotPasswordRes} from './index.type';
import useToast from './useToast';

const useChangeForgotPassword = () => {
  const {loading: changePasswordLoading, makeApiCall} = useApi({
    url: '/auth/reset-password',
    method: 'PUT',
  });
  const {showToast} = useToast();

  const changePassword = async (formData: IResetPasswordReq) => {
    const {response, error} = await makeApiCall<
      IResetPasswordReq,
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
  return {changePasswordLoading, changePassword};
};

export default useChangeForgotPassword;
