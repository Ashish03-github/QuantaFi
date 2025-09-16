import {View, Text} from 'react-native';
import React, {useCallback} from 'react';
import useApi from '../../../hooks/useApi';
import {ISaveBudgetReq} from '../../../hooks/index.type';
import {IRegisterAccountRes} from '../../Auth/types';
import useToast from '../../../hooks/useToast';
import {useFocusEffect} from '@react-navigation/native';

interface IPayload {
  currentPassword: string;
  newPassword: string;
}
const useUpdatePassword = () => {
  let isPasswordChanged = false;
  const {loading: updatePasswordLoading, makeApiCall} = useApi({
    url: '/auth/change-password',
    method: 'PUT',
  });
  const {showToast} = useToast();

  const updatePassword = async (Payload: IPayload) => {
    const {response, error} = await makeApiCall<IPayload, IRegisterAccountRes>(
      Payload,
    );

    if (response?.success) {
      isPasswordChanged = response?.success;
      showToast('success', response.message);
      // return response;
    }

    if (!response?.success && response?.message) {
      showToast('error', response.message);

      // return response;
    }
    if (error) {
      showToast('error', error.message);
    }

    return {isPasswordChanged, response};
  };

  return {updatePasswordLoading, updatePassword};
};

export default useUpdatePassword;
