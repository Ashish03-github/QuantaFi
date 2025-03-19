import React, {useCallback, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {loginSliceValue} from '../redux/reducers/login/index.action';
import axios from 'axios';
import {recordError, traceCallback} from '../utils/log';
import {loggedInUserSliceValue} from '../redux/reducers/user';
import {BASE_URL} from '../theme/variables';
import {logoutUser} from '../redux/reducers/login/index.action';
// import NetInfo, {useNetInfo} from '@react-native-community/netinfo';

interface Props {
  url: string;
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  useTimeZone?: boolean;
}

export default function ({url, method = 'POST', useTimeZone = false}: Props) {
  const dispatch = useDispatch();
  const {userDetails} = useSelector(loginSliceValue);
  const loggedInUser = useSelector(loggedInUserSliceValue);
  // const netInfo = useNetInfo();

  const [reachable, setReachable] = useState(true);
  const [loading, setLoading] = useState(false);

  // React.useEffect(() => {
  //   const unsubscribe = NetInfo.addEventListener(state => {
  //     setReachable(
  //       state.isInternetReachable == null ? true : state.isInternetReachable,
  //     );
  //   });
  //   return unsubscribe;
  // }, []);

  const makeApiCall = useCallback(
    async <T, R>(
      input?: T,
    ): Promise<{
      response: R | undefined;
      loading: boolean;
      error: {error: {}; message: string; success: boolean} | undefined;
    }> => {
      if (reachable) {
        setLoading(true);
        try {
          const config = {
            url: `${BASE_URL + url}`,
            method,
            data: input,
            headers: {
              'Content-Type': 'application/json',
              timezone: '',
              Authorization: '',
            },
          };
          if (userDetails?.accessToken) {
            config.headers.Authorization = 'Bearer ' + userDetails.accessToken;
          }
          if (useTimeZone) {
            config.headers.timezone =
              Intl.DateTimeFormat().resolvedOptions().timeZone;
            // const offset = new Date().getTimezoneOffset();
            // console.log(offset);
          }
          // traceCallback('UseApi.makeApiCall', 'config:', config);
          const response = await axios(config);

          console.log("response =====>",response)
          if (response) {
            return {response: response.data, loading, error: undefined};
          } else {
            console.log(url, 'url');

            recordError(
              new Error('useApiError Else'),
              `url: ${url} , method: ${method} user:${JSON.stringify({
                name:
                  loggedInUser?.user?.userProfile.firstName +
                  ' ' +
                  loggedInUser?.user?.userProfile.lastName,
                _id: loggedInUser?.user?.userProfile._id,
              })} data: ${JSON.stringify(input)}`,
            );
            return {
              response: undefined,
              loading: false,
              error: {
                message: 'Error fetching Data',
                success: false,
                error: {},
              },
            };
          }
        } catch (e: any) {
          const error =
            e.response && e.response && e.response.data ? e.response.data : e;
          traceCallback('useApi Catch error', error);
          recordError(
            new Error('useApiError Catch'),
            `url: ${url} , method: ${method} user:${JSON.stringify({
              name:
                loggedInUser?.user?.userProfile.firstName +
                ' ' +
                loggedInUser?.user?.userProfile.lastName,
              _id: loggedInUser?.user?.userProfile._id,
            })} dataInput: ${JSON.stringify(input)}`,
          );
          // if (
          //   error &&
          //   !error.success &&
          //   error.message === 'Invalid or expired token'
          // )
          //   dispatch(logoutUser());
          return {
            response: undefined,
            loading,
            error,
          };
        } finally {
          setLoading(false);
        }
      } else
        return {
          response: undefined,
          loading: false,
          error: {
            message: "You're using the app in offline mode.",
            success: false,
            error: {},
          },
        };
    },
    [loading, method, url, useTimeZone, loggedInUser?.user, userDetails],
  );

  return {loading, makeApiCall};
}
