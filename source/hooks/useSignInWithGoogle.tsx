import {View, Text} from 'react-native';
import React, {useCallback} from 'react';
import useApi from './useApi';
import {IPaymentCategoriesRes, SignInWithGoogleResponse} from './index.type';
import useToast from './useToast';
import {useFocusEffect} from '@react-navigation/native';

interface IPayload{
  idToken:string
}
const useSignInWithGoogle = () => {
  const [userData, setUserData] = React.useState();
  const {loading: signInProgress, makeApiCall} = useApi({
    url: '/auth/google',
    method: 'POST',
  });
  const { showToast } = useToast();

  const storeSignInWithGoogleResponse = async (data:IPayload) => {
    const {response, error} = await makeApiCall<IPayload,SignInWithGoogleResponse>(data);

    console.log("Sign In API response =>",response);
    if (response?.success) {
      // setUserData(response);
    }

    if (!response?.success && response?.message) {
      // showToast('error', response.message);
      setUserData(undefined);
    }
    if (error) {
      showToast('error', error.message);
      setUserData(undefined);
    }

    return { response }
  };

//   useFocusEffect(
//     useCallback(() => {
//         getPaymentCategories();
//     }, []),
//   );

  return {signInProgress, storeSignInWithGoogleResponse, userData};
};

export default useSignInWithGoogle;
