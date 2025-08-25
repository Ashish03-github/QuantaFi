import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { DrawerNavigation } from '../../../navigation';
import { RootState } from '../../../redux/store';
import { loginUser, loginWithApple, loginWithGoogle } from '../../../redux/reducers/login/index.action';
import { useToast } from '../../../hooks';

import {
  setupNotifications,
  handleGoogleSignIn,
  handleAppleSignIn,
  validateLoginForm,
  updateLoginState,
  setLoginError,
  initializeLoginState,
  handleLoginError,
  LoginState,
} from '../services/loginHelper';
import { getApp } from '@react-native-firebase/app';
import crashlytics, {
  getCrashlytics,
  log as crashlyticsLog,
} from '@react-native-firebase/crashlytics';

interface LoginRouteParams {
  email: string;
  newUser?: boolean;
}

export const useLogin = () => {
  const dispatch = useDispatch();
  const { showToast } = useToast();
  const navigation = useNavigation<DrawerNavigation>();
  const route: RouteProp<{ params: LoginRouteParams }, 'params'> = useRoute();

  const [state, setState] = useState<LoginState>(() =>
    initializeLoginState(route?.params?.email)
  );

  const loginReducer = useSelector((state: RootState) => state.loginReducer);

  // Initialize notifications
  useEffect(() => {
    setupNotifications();
  }, []);

  // Handle route params
  useEffect(() => {
    if (route?.params?.email) {
      setState(prevVal => updateLoginState(prevVal, 'email', route.params.email));
    }
  }, [route]);

  // Handle login errors
  useEffect(() => {
    if (
      loginReducer.error &&
      !loginReducer.error.success &&
      loginReducer.error.message
    ) {
      setState(prevVal => handleLoginError(prevVal, loginReducer.error?.message || 'Login failed'));
    }
  }, [loginReducer]);

  const handleEmailChange = (value: string) => {
    setState(prevVal => updateLoginState(prevVal, 'email', value));
  };

  const handlePasswordChange = (value: string) => {
    setState(prevVal => updateLoginState(prevVal, 'password', value));
  };

  const handleLogin = async () => {
    const validation = validateLoginForm(state);

    if (!validation.isValid) {
      let newState = state;
      if (validation.errors.email) {
        newState = setLoginError(newState, 'email', validation.errors.email);
      }
      if (validation.errors.password) {
        newState = setLoginError(newState, 'password', validation.errors.password);
      }
      setState(newState);
      return;
    }

    dispatch(
      loginUser(
        { email: state.email.value, password: state.password.value },
        false,
      ),
    );
  };

  const signInWithGoogle = async () => {
    const result = await handleGoogleSignIn();

    if (result.success && result.data) {
      dispatch(loginWithGoogle(result.data, false));
    } else {
      showToast('error', result.error || 'Google sign-in failed');
    }
  };

  const signInWithApple = async () => {
    const result = await handleAppleSignIn();

    if (result.success && result.data) {
      dispatch(loginWithApple(result.data, false));
    } else {
      showToast('error', result.error || 'Apple sign-in failed');
    }
  };

  const navigateToForgotPassword = () => {
    navigation.navigate('ForgotPassword');
  };

  const navigateToRegister = () => {
    navigation.navigate('Register');
  };

  return {
    state,
    loading: loginReducer.loading,
    handleEmailChange,
    handlePasswordChange,
    handleLogin,
    signInWithGoogle,
    signInWithApple,
    navigateToForgotPassword,
    navigateToRegister,
  };
};


