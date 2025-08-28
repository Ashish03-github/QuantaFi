import useApi from '../../../hooks/useApi';
import {IForgotPasswordReq, IForgotPasswordRes} from '../types';
import useToast from '../../../hooks/useToast';

const useResendCode = () => {
  const {loading: resendCodeLoading, makeApiCall} = useApi({
    url: '/auth/resend-otp',
    method: 'POST',
  });
  const {showToast} = useToast();

  const resendCode = async (formData: IForgotPasswordReq) => {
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
  return {resendCodeLoading, resendCode};
};

export default useResendCode;


