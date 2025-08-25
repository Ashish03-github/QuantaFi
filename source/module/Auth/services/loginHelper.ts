import { GoogleSignin, isErrorWithCode, isSuccessResponse, statusCodes } from '@react-native-google-signin/google-signin';
import auth from '@react-native-firebase/auth';
import { appleAuth } from '@invertase/react-native-apple-authentication';
import notifee from '@notifee/react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { validateEmail, validatePassword } from '../../../utils/validations';
import { getFirstAndLastName, isPlatformIos } from '../../../utils/helper';
import { registerFCMToken } from '../../../utils/FCMService/FCMToken';

export { isPlatformIos } from '../../../utils/helper';

export interface LoginState {
  email: { value: string; error: string };
  password: { value: string; error: string };
}

export interface LoginValidationResult {
  isValid: boolean;
  errors: {
    email?: string;
    password?: string;
  };
}

export interface GoogleSignInResult {
  success: boolean;
  data?: {
    idToken: string;
    firstName: string;
    lastName: string;
  };
  error?: string;
}

export interface AppleSignInResult {
  success: boolean;
  data?: {
    idToken: string;
    firstName: string;
    lastName: string;
  };
  error?: string;
}

export const configureGoogleSignIn = () => {
  GoogleSignin.configure({
    webClientId: "739922298425-ptddkpd5rt8gg2kqoaf4t87ih2941nk3.apps.googleusercontent.com",
    iosClientId: "739922298425-l0okil2grdcjp7fa4elockg43kkabgkp.apps.googleusercontent.com",
    forceCodeForRefreshToken: true
  });
};

export const validateLoginForm = (state: LoginState): LoginValidationResult => {
  const errors: { email?: string; password?: string } = {};

  if (!validateEmail(state.email.value)) {
    errors.email = 'Please enter valid email address';
  }

  if (!validatePassword(state.password.value)) {
    errors.password = 'Password must be at least 8 characters long and must contain at least one numeric, special character, one lowercase letter and one uppercase letter.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

export const setupNotifications = async (): Promise<void> => {
  try {
    await notifee.requestPermission();
    await registerFCMToken();
  } catch (error) {
    console.error('Failed to setup notifications:', error);
  }
};

export const handleGoogleSignIn = async (): Promise<GoogleSignInResult> => {
  try {
    await GoogleSignin.hasPlayServices();
    const response = await GoogleSignin.signIn();

    if (isSuccessResponse(response)) {
      const googleCredential = auth.GoogleAuthProvider.credential(response.data.idToken);
      const userCredential = await auth().signInWithCredential(googleCredential);

      if (userCredential?.user?.uid) {
        const { displayName } = userCredential.user;
        const { firstName, lastName } = getFirstAndLastName(displayName ?? 'Guest');
        await AsyncStorage.setItem('loginProvider', 'google');

        return {
          success: true,
          data: {
            idToken: await userCredential.user.getIdToken(),
            firstName,
            lastName
          }
        };
      }
    }

    return {
      success: false,
      error: 'Google sign-in was cancelled or failed'
    };
  } catch (error) {
    if (isErrorWithCode(error)) {
      switch (error.code) {
        case statusCodes.IN_PROGRESS:
          return { success: false, error: 'Sign-in operation already in progress' };
        case statusCodes.PLAY_SERVICES_NOT_AVAILABLE:
          return { success: false, error: 'Play services not available or outdated' };
        default:
          return { success: false, error: 'Google sign-in failed' };
      }
    } else {
      return { success: false, error: 'An unexpected error occurred during Google sign-in' };
    }
  }
};

export const handleAppleSignIn = async (): Promise<AppleSignInResult> => {
  try {
    const appleAuthRequestResponse = await appleAuth.performRequest({
      requestedOperation: appleAuth.Operation.LOGIN,
      requestedScopes: [appleAuth.Scope.FULL_NAME, appleAuth.Scope.EMAIL],
    });

    if (!appleAuthRequestResponse.identityToken) {
      return { success: false, error: 'Apple Sign-In failed - no identity token returned' };
    }

    const { identityToken, nonce, fullName } = appleAuthRequestResponse;

    let firstName = 'Guest';
    let lastName = '';

    if (fullName) {
      const { givenName, familyName } = fullName;
      if (givenName) firstName = givenName;
      if (familyName) lastName = familyName;
      await AsyncStorage.setItem('appleFirstName', firstName);
      await AsyncStorage.setItem('appleLastName', lastName);
    } else {
      const storedFirstName = await AsyncStorage.getItem('appleFirstName');
      const storedLastName = await AsyncStorage.getItem('appleLastName');
      firstName = storedFirstName ?? 'Guest';
      lastName = storedLastName ?? '';
    }

    const appleCredential = auth.AppleAuthProvider.credential(identityToken, nonce);
    const firebaseUserCredential = await auth().signInWithCredential(appleCredential);
    const firebaseIdToken = await firebaseUserCredential.user.getIdToken();

    await AsyncStorage.setItem('loginProvider', 'apple');

    return {
      success: true,
      data: { idToken: firebaseIdToken, firstName, lastName }
    };
  } catch (error) {
    console.error('Apple Sign-In error', error);
    return { success: false, error: 'Sign-In with Apple ID failed. Please try again on an iOS device.' };
  }
};

export const updateLoginState = (
  currentState: LoginState,
  field: 'email' | 'password',
  value: string
): LoginState => ({
  ...currentState,
  [field]: { value, error: '' }
});

export const setLoginError = (
  currentState: LoginState,
  field: 'email' | 'password',
  error: string
): LoginState => ({
  ...currentState,
  [field]: { value: currentState[field].value, error }
});

export const initializeLoginState = (email?: string): LoginState => ({
  email: { value: email || '', error: '' },
  password: { value: '', error: '' }
});

export const handleLoginError = (
  currentState: LoginState,
  errorMessage: string
): LoginState => ({
  ...currentState,
  password: { value: currentState.password.value, error: errorMessage }
});

export const getButtonStyles = (isIOS: boolean, baseStyle: any, iosStyle: any) => (
  isIOS ? iosStyle : baseStyle
);


