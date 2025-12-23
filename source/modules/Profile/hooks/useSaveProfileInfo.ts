import useApi from '../../../hooks/useApi';
import { ISaveProfileReq } from '../types';
import { IForgotPasswordRes } from '../../Auth/types';
import useToast from '../../../hooks/useToast';

const useSaveProfileInfo = () => {
  const { loading: saveProfileLoading, makeApiCall } = useApi({
    url: '/auth/profile',
    method: 'PUT',
  });
  const { showToast } = useToast();

  const saveProfileInfo = async (formData: ISaveProfileReq) => {
    // console.log("FORM DATA ==>",formData);
    const { response, error } = await makeApiCall<
      ISaveProfileReq,
      IForgotPasswordRes
    >(formData);

    // console.log("SAVE PROFILE INFO RESPONSE ==>",formData);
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
  return { saveProfileLoading, saveProfileInfo };
};

export default useSaveProfileInfo;
