import {View, Text} from 'react-native';
import React, {useCallback} from 'react';
import useApi from './useApi';
import {ISaveBudgetReq, IRegisterAccountRes, INotificationPreferenceResponse} from './index.type';
import useToast from './useToast';
import {useFocusEffect} from '@react-navigation/native';


interface IPayload {
  notificationMethods : string[]
}
const useUpdateNotificationPreference = () => {

  const {loading: updatePreferenceLoading, makeApiCall} = useApi({
    url: '/auth/update-reminder-settings',
    method: 'PUT',
  });
  const {showToast} = useToast();

  const updateNotificationPreference = async (data:IPayload) => {
    const {response, error} = await makeApiCall<IPayload, INotificationPreferenceResponse>(data);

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

  return { updatePreferenceLoading, updateNotificationPreference};
};


export default useUpdateNotificationPreference;
