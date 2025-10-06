import React, { useCallback, useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { loginSliceValue } from '../redux/reducers/login/index.action';
import axios from 'axios';
import NetInfo from '@react-native-community/netinfo';
import { recordError, traceCallback } from '../utils/log';
import { loggedInUserSliceValue, resetLoggedInData } from '../redux/reducers/user';
import { BASE_URL } from '../theme/variables';
import { logoutUser } from '../redux/reducers/login/index.action';
import { signOut } from '../utils/helper';
import useToast from './useToast';
import CrashReporter from '../utils/crashlytics/CrashReporter';

// Global flag to prevent multiple 401 toasts
let isTokenExpired = false;

interface Props {
  url: string;
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  useTimeZone?: boolean;
}

type ApiResponse<R> = {
  response: R | undefined;
  loading: boolean;
  error:
  | {
    message: string;
    success: boolean;
    error: any;
  }
  | undefined;
};

export default function ({ url, method = 'POST', useTimeZone = false }: Props) {
  const dispatch = useDispatch();
  const { userDetails } = useSelector(loginSliceValue);
  const loggedInUser = useSelector(loggedInUserSliceValue);
  const { showToast } = useToast();
  const [loading, setLoading] = useState(false);
  const [reachable, setReachable] = useState(true);

  const checkConnectivity = async () => {
    const state = await NetInfo.fetch();
    const reachable = state.isConnected === true;
    setReachable(reachable);
  };

  useEffect(() => {
    checkConnectivity();
  }, []);

  const makeApiCall = useCallback(
    async <T, R>(input?: T, overrideUrl?: string): Promise<ApiResponse<R>> => {
      if (!reachable) {
        return {
          response: undefined,
          loading: false,
          error: {
            message: "You're using the app in offline mode.",
            success: false,
            error: {},
          },
        };
      }

      setLoading(true);
      // console.log('Token =>', userDetails?.accessToken);

      const config = {
        url: `${BASE_URL + (overrideUrl || url)}`,
        method,
        data: input,
        timeout: 10000,
        headers: {
          'Content-Type': 'application/json',
          timezone: useTimeZone
            ? Intl.DateTimeFormat().resolvedOptions().timeZone
            : '',
          Authorization: userDetails?.accessToken
            ? `Bearer ${userDetails.accessToken}`
            : '',
        },
      };
      console.log('API Request Config:', config);

      try {
        const response = await axios(config);
        return {
          response: response.data as R,
          loading: false,
          error: undefined,
        };
      } catch (error: any) {
        // traceCallback('useApi Catch error', {
        //   message: error.message,
        //   stack: error.stack,
        //   config: error.config,
        // });

        CrashReporter.reportApiFailure(config.url, error, {
          url: url,
          method: config.method,
          status: error.response?.status,
          reason: error,
          userId: loggedInUser.user?.userProfile._id || '',
          email: loggedInUser.user?.userProfile.email || '',
        });

        if (error.response?.status === 401 && !isTokenExpired) {
          // Set flag to prevent multiple toasts
          isTokenExpired = true;

          // Show toast only once
          showToast('error', 'Your session has expired. Please log in again.');

          // Perform logout operations
          await signOut();
          dispatch(logoutUser());
          dispatch(resetLoggedInData());

          // Reset flag after a delay to allow for future login attempts
          setTimeout(() => {
            isTokenExpired = false;
          }, 5000);
        }

        return {
          response: undefined,
          loading: false,
          error: {
            message: error.response?.data?.message || 'Error fetching Data',
            success: false,
            error: error.response?.data || {},
          },
        };
      } finally {
        setLoading(false);
      }
    },
    [loading, method, url, useTimeZone, loggedInUser?.user, userDetails],
  );

  return { loading, makeApiCall };
}
