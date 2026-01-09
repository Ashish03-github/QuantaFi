import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { DrawerNavigation } from '../../../navigation';
import { RootState } from '../../../redux/store';
import {
  loginUser,
  loginWithApple,
  loginWithGoogle,
} from '../../../redux/reducers/login/index.action';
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
} from '../services/loginHelper';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { LoginState } from '../types';
import CrashReporter from '../../../utils/crashlytics/CrashReporter';
import { getCrashlytics } from '@react-native-firebase/crashlytics';
import analyticsService from '../../../utils/analytics/AnalyticsService';
import { EVENT_NAMES } from '../../../utils/analytics';
const crashlytics = getCrashlytics();

interface LoginRouteParams {
  email: string;
  newUser?: boolean;
}

export const useLoginController = () => {
  const dispatch = useDispatch();
  const { showToast } = useToast();
  const navigation = useNavigation<DrawerNavigation>();
  const route: RouteProp<{ params: LoginRouteParams }, 'params'> = useRoute();

  const [state, setState] = useState<LoginState>(() =>
    initializeLoginState(route?.params?.email),
  );

  const loginReducer = useSelector((state: RootState) => state.loginReducer);

  useEffect(() => {
    try {
      setupNotifications();
    } catch (error) {
      CrashReporter.reportScreenError('Login', error, {
        reason: 'Notification setup failed',
      });
    }
  }, []);

  useEffect(() => {
    try {
      if (route?.params?.email) {
        CrashReporter.logEvent('Email prefilled from route', { email: route.params.email });
        setState(prevVal =>
          updateLoginState(prevVal, 'email', route.params.email),
        );
      }
    } catch (error) {
      CrashReporter.reportScreenError('Login', error, {
        reason: 'Failed to update email from route params',
      });
    }
  }, [route]);

  useEffect(() => {
    if (
      loginReducer.error &&
      !loginReducer.error.success &&
      loginReducer.error.message
    ) {
      const clearGoogleSignInSession = async () => {
        const hasPreviousSignIn = await GoogleSignin.hasPreviousSignIn();
        if (hasPreviousSignIn) {
          await GoogleSignin.signOut();
        }
      };
      clearGoogleSignInSession();

      try {
        CrashReporter.logEvent('Login reducer error', { message: loginReducer.error.message });
        setState(prevVal =>
          handleLoginError(
            prevVal,
            loginReducer.error?.message || 'Login failed',
          ),
        );
      } catch (error) {
        CrashReporter.reportScreenError('Login', error, {
          reason: 'Reducer error handling failed',
          email: state.email.value,
        });
      }
    }
  }, [loginReducer]);

  const handleEmailChange = (value: string) => {
    setState(prevVal => updateLoginState(prevVal, 'email', value));
  };

  const handlePasswordChange = (value: string) => {
    setState(prevVal => updateLoginState(prevVal, 'password', value));
  };

  const handleLogin = async () => {
    CrashReporter.logEvent('Login attempt started', { email: state.email.value });

    // Track login attempt
    analyticsService.logEvent(EVENT_NAMES.LOGIN, { method: 'email' });

    try {
      const validation = validateLoginForm(state);

      if (!validation.isValid) {
        CrashReporter.logEvent('Login validation failed', { errors: validation.errors });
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

      CrashReporter.logEvent('Login API dispatched', { email: state.email.value });
    } catch (error: any) {
      CrashReporter.reportScreenError('Login', error, {
        reason: 'Login process failed',
        email: state.email.value,
      });
    }
  };

  const signInWithGoogle = async () => {
    CrashReporter.logEvent('Google sign-in started');
    analyticsService.logEvent(EVENT_NAMES.LOGIN_FAILED, { method: 'google' });
    try {
      const result = await handleGoogleSignIn();

      if (result.success && result.data) {
        // Track successful Google sign-in
        analyticsService.logLogin('google', true);

        dispatch(loginWithGoogle(result.data, false));
        CrashReporter.logEvent('Google sign-in success');
      } else {
        showToast('error', result.error || 'Google sign-in failed');
        analyticsService.logEvent(EVENT_NAMES.LOGIN_FAILED, {
          method: 'google',
          reason: result.error || 'Google sign-in failed',
        });
        CrashReporter.reportApiFailure('GoogleSignIn', result.error, {
          screen: 'Login',
          reason: 'Google login failed',
        });
      }
    } catch (error: any) {
      analyticsService.logEvent(EVENT_NAMES.LOGIN_FAILED, {
        method: 'google',
        reason: error.message || 'Google sign-in exception',
      });
      CrashReporter.reportApiFailure('GoogleSignIn', error, {
        screen: 'Login',
        reason: 'Google sign-in exception',
      });
    }
  };

  const signInWithApple = async () => {
    CrashReporter.logEvent('Apple sign-in started');
    analyticsService.logEvent(EVENT_NAMES.LOGIN, { method: 'apple' });
    try {
      const result = await handleAppleSignIn();

      if (result.success && result.data) {
        // Track successful Apple sign-in
        analyticsService.logLogin('apple', true);

        dispatch(loginWithApple(result.data, false));
        CrashReporter.logEvent('Apple sign-in success');
      } else {
        showToast('error', result.error || 'Apple sign-in failed');
        analyticsService.logEvent(EVENT_NAMES.LOGIN_FAILED, {
          method: 'apple',
          reason: result.error || 'Apple sign-in failed',
        });
        CrashReporter.reportApiFailure('AppleSignIn', result.error, {
          screen: 'Login',
          reason: 'Apple login failed',
        });
      }
    } catch (error: any) {
      CrashReporter.reportApiFailure('AppleSignIn', error, {
        screen: 'Login',
        reason: 'Apple sign-in exception',
      });
    }
  };

  const navigateToForgotPassword = () => {
    CrashReporter.logEvent('Navigating to ForgotPassword');
    navigation.navigate('ForgotPassword');
  };

  const navigateToRegister = () => {
    CrashReporter.logEvent('Navigating to Register');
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
