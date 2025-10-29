import useApi from '../../../hooks/useApi';
import {ISecurityPreferenceResponse} from '../../../hooks/index.type';
import useToast from '../../../hooks/useToast';

interface IPayload {
  securityMethods: string[];
}

const useUpdateSecurityPreference = () => {
  const {loading: updatePreferenceLoading, makeApiCall} = useApi({
    url: '/auth/update-security-settings',
    method: 'PUT',
  });
  const {showToast} = useToast();

  const updateSecurityPreference = async (data: IPayload) => {
    const {response, error} = await makeApiCall<
      IPayload,
      ISecurityPreferenceResponse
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

  return {updatePreferenceLoading, updateSecurityPreference};
};

export default useUpdateSecurityPreference;
