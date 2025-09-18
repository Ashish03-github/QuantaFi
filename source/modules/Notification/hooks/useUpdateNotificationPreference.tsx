import useApi from '../../../hooks/useApi';
import {INotificationPreferenceResponse} from '../../../hooks/index.type';
import useToast from '../../../hooks/useToast';

interface IPayload {
  notificationMethods: string[];
}
const useUpdateNotificationPreference = () => {
  const {loading: updatePreferenceLoading, makeApiCall} = useApi({
    url: '/auth/update-reminder-settings',
    method: 'PUT',
  });
  const {showToast} = useToast();

  const updateNotificationPreference = async (data: IPayload) => {
    const {response, error} = await makeApiCall<
      IPayload,
      INotificationPreferenceResponse
    >(data);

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

  return {updatePreferenceLoading, updateNotificationPreference};
};

export default useUpdateNotificationPreference;
