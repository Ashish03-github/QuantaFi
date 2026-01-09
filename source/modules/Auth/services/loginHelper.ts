import { GoogleSignin, isErrorWithCode, isSuccessResponse, statusCodes } from '@react-native-google-signin/google-signin';
import auth from '@react-native-firebase/auth';
import { appleAuth } from '@invertase/react-native-apple-authentication';
import notifee from '@notifee/react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { validateEmail, validatePassword, validateOnlyChacters } from '../../../utils/validations';
import { getFirstAndLastName, isPlatformIos } from '../../../utils/helper';
import { registerFCMToken } from '../../../utils/fcmService/FCMToken';
import CrashReporter from '../../../utils/crashlytics/CrashReporter';
import { getCrashlytics } from '@react-native-firebase/crashlytics';
import { AppleSignInResult, GoogleSignInResult, LoginState, LoginValidationResult } from '../types';
export { isPlatformIos } from '../../../utils/helper';


const crashlytics = getCrashlytics();

export const configureGoogleSignIn = () => {
  GoogleSignin.configure({
    webClientId: '739922298425-ptddkpd5rt8gg2kqoaf4t87ih2941nk3.apps.googleusercontent.com',
    iosClientId: '739922298425-l0okil2grdcjp7fa4elockg43kkabgkp.apps.googleusercontent.com',
    forceCodeForRefreshToken: true,
  });
  CrashReporter.setScreen('LoginScreen');
  crashlytics.log('[LOGIN] Google Sign-In configured');
};

export const validateLoginForm = (state: LoginState): LoginValidationResult => {
  const errors: { email?: string; password?: string } = {};

  if (!validateEmail(state.email.value)) {
    errors.email = 'Please enter valid email address';
    CrashReporter.reportScreenError('LoginScreen', new Error('Invalid Email'), {
      screen: 'LoginScreen',
      reason: 'Invalid email entered',
    });
  }

  if (!validatePassword(state.password.value)) {
    errors.password = 'Password must be at least 8 characters long and must contain at least one numeric, special character, one lowercase letter and one uppercase letter.';
    CrashReporter.reportScreenError('LoginScreen', new Error('Invalid Password'), {
      screen: 'LoginScreen',
      reason: 'Weak password entered',
    });
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

export const setupNotifications = async (): Promise<void> => {
  try {
    await notifee.requestPermission();
    await registerFCMToken();
    crashlytics.log('[LOGIN] Notification setup complete');
  } catch (error) {
    CrashReporter.reportScreenError('LoginScreen', error, {
      screen: 'LoginScreen',
      reason: 'Notification setup failed',
    });
  }
};

export const handleGoogleSignIn = async (): Promise<GoogleSignInResult> => {
  crashlytics.log('[LOGIN] Starting Google Sign-In');
  try {
    try {
      const hasPreviousSignIn = await GoogleSignin.hasPreviousSignIn();
      if (hasPreviousSignIn) {
        await GoogleSignin.signOut();
      }
    } catch (signOutError: any) {
    }

    await GoogleSignin.hasPlayServices();
    const response = await GoogleSignin.signIn();

    if (isSuccessResponse(response)) {
      crashlytics.log('[LOGIN] Google sign-in success response received');

      const googleCredential = auth.GoogleAuthProvider.credential(response.data.idToken);
      const userCredential = await auth().signInWithCredential(googleCredential);

      if (userCredential?.user?.uid) {
        const { displayName, email, uid } = userCredential.user;
        const { firstName: rawFirstName, lastName: rawLastName } = getFirstAndLastName(displayName ?? 'Guest');
        const firstName = validateOnlyChacters(rawFirstName) || 'Guest';
        const lastName = validateOnlyChacters(rawLastName) || '';
        CrashReporter.setUser(uid, email || 'Unknown');
        await AsyncStorage.setItem('loginProvider', 'google');
        const idToken = await userCredential.user.getIdToken();

        const resultData = {
          idToken,
          firstName,
          lastName,
        };
        crashlytics.log(`[LOGIN] Google user signed in: ${uid}`);
        return {
          success: true,
          data: resultData,
        };
      } else {
        return {
          success: false,
          error: 'Google sign-in was cancelled or failed - No user UID',
        };
      }
    } else {
      return {
        success: false,
        error: 'Google sign-in was cancelled or failed - Invalid response',
      };
    }
  } catch (error: any) {
    CrashReporter.reportScreenError('LoginScreen', error, {
      screen: 'LoginScreen',
      reason: 'Google Sign-In failed',
    });

    if (isErrorWithCode(error)) {
      switch (error.code) {
        case statusCodes.IN_PROGRESS:
          return { success: false, error: 'Sign-in operation already in progress' };
        case statusCodes.PLAY_SERVICES_NOT_AVAILABLE:
          return { success: false, error: 'Play services not available or outdated' };
        default:
          return { success: false, error: `Google sign-in failed with code: ${error.code}` };
      }
    } else {
      return { success: false, error: `An unexpected error occurred: ${error?.message || 'Unknown error'}` };
    }
  }
};

export const handleAppleSignIn = async (): Promise<AppleSignInResult> => {
  crashlytics.log('[LOGIN] Starting Apple Sign-In');

  try {
    const appleAuthRequestResponse = await appleAuth.performRequest({
      requestedOperation: appleAuth.Operation.LOGIN,
      requestedScopes: [appleAuth.Scope.FULL_NAME, appleAuth.Scope.EMAIL],
    });

    if (!appleAuthRequestResponse.identityToken) {
      CrashReporter.reportScreenError('LoginScreen', new Error('No Apple identity token'), {
        screen: 'LoginScreen',
        reason: 'Apple Sign-In failed - no identity token',
      });
      return { success: false, error: 'Apple Sign-In failed - no identity token returned' };
    }

    const { identityToken, nonce, fullName } = appleAuthRequestResponse;

    let firstName = 'Guest';
    let lastName = '';

    if (fullName) {
      const { givenName, familyName } = fullName;
      if (givenName) { firstName = givenName; }
      if (familyName) { lastName = familyName; }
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

    const sanitizedFirstName = validateOnlyChacters(firstName) || 'Guest';
    const sanitizedLastName = validateOnlyChacters(lastName) || '';

    CrashReporter.setUser(firebaseUserCredential.user.uid, firebaseUserCredential.user.email || 'Unknown');
    await AsyncStorage.setItem('loginProvider', 'apple');
    crashlytics.log(`[LOGIN] Apple user signed in: ${firebaseUserCredential.user.uid}`);

    return {
      success: true,
      data: { idToken: firebaseIdToken, firstName: sanitizedFirstName, lastName: sanitizedLastName },
    };
  } catch (error: any) {
    CrashReporter.reportScreenError('LoginScreen', error, {
      screen: 'LoginScreen',
      reason: 'Apple Sign-In failed',
    });

    if (error.code === appleAuth.Error.CANCELED) {
      return { success: false, error: 'Apple Sign-In was cancelled by user' };
    } else {
      return { success: false, error: 'Apple Sign-In failed' };
    }
  }
};

export const updateLoginState = (
  currentState: LoginState,
  field: 'email' | 'password',
  value: string
): LoginState => ({
  ...currentState,
  [field]: { value, error: '' },
});

export const setLoginError = (
  currentState: LoginState,
  field: 'email' | 'password',
  error: string
): LoginState => ({
  ...currentState,
  [field]: { value: currentState[field].value, error },
});

export const initializeLoginState = (email?: string): LoginState => ({
  email: { value: email || '', error: '' },
  password: { value: '', error: '' },
});

export const handleLoginError = (
  currentState: LoginState,
  errorMessage: string
): LoginState => ({
  ...currentState,
  password: { value: currentState.password.value, error: errorMessage },
});

export const getButtonStyles = (isIOS: boolean, baseStyle: any, iosStyle: any) => (
  isIOS ? iosStyle : baseStyle
);


