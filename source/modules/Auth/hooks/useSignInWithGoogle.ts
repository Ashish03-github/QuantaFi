import React from 'react';
import useApi from '../../../hooks/useApi';
import { SignInWithGoogleResponse, UserDetails } from '../types/index';
import useToast from '../../../hooks/useToast';

interface IPayload {
  idToken: string;
}

const useSignInWithGoogle = () => {
  const [userData, setUserData] = React.useState<UserDetails>();
  const { loading: signInProgress, makeApiCall } = useApi({
    url: '/auth/google',
    method: 'POST',
  });
  const { showToast } = useToast();

  const storeSignInWithGoogleResponse = async (formData: IPayload) => {
    const { response, error } = await makeApiCall<IPayload, SignInWithGoogleResponse>(formData);

    if (response?.success) {
      setUserData(response.user);
      showToast('success', response.message);
    }

    if (!response?.success && response?.message) {
      showToast('error', response.message);
      setUserData(undefined);
    }
    if (error) {
      showToast('error', error.message);
      setUserData(undefined);
    }

    return { userData };
  };

  return { signInProgress, storeSignInWithGoogleResponse, userData };
};

export default useSignInWithGoogle;


