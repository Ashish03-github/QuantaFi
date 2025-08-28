import useApi from '../../../hooks/useApi';
import {IForgotPasswordReq, IForgotPasswordRes} from '../types';
import useToast from '../../../hooks/useToast';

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


