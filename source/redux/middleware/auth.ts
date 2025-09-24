import {Platform} from 'react-native';
import DeviceInfo from 'react-native-device-info';
import axios from 'axios';

import * as actions from '../actions/api';
import {BASE_URL} from '../../theme/variables';

const deviceInfo = DeviceInfo.getVersion();
const platform = Platform.OS === 'android' ? 'android' : 'ios';
const utcTimeOffset = new Date().getTimezoneOffset();

const api =
  ({dispatch, getState}: any) =>
  (next: any) =>
  async (action: any) => {
    if (action.type !== actions.apiCallBegan.type) {
      return next(action);
    }

    const {
      url,
      method,
      data,
      onAuthStart,
      onAuthSuccess,
      onAuthFailed,
      onAuthReset,
    } = action.payload;
    if (onAuthStart) {
      dispatch({type: onAuthStart});
    }
    next(action);

    const {loginReducer} = getState();

    try {
      if (onAuthReset) {
        // const config = {
        //   url: BASE_URL + '/users/logout',
        //   method: 'GET',
        //   headers: {
        //     'Content-Type': 'application/json',
        //     access_token: loginReducer.userDetails.data.access_token,
        //   },
        // };

        // await axios(config);
        // console.log('called lgout');

        return dispatch({type: onAuthReset, payload: null});
      }

      const config = {
        url: BASE_URL + url,
        method,
        data: data.formData,
        headers: {'Content-Type': 'application/json'},
        params: {
          offset: utcTimeOffset,
          os: platform,
          version: deviceInfo,
        },
      };

      // console.log(config);
      const response = await axios(config);
      // console.log(response);

      if (response.data.success) {
        response.data.newUser = data.newUser;
        // For General
        dispatch(actions.apiCallSuccess(response.data));

        // For Specific
        if (onAuthSuccess) {
          dispatch({type: onAuthSuccess, payload: response.data});
        }
      } else {
        // console.log('API Error', response.data);

        // For General
        dispatch(actions.apiCallFailed(response.data));

        // For Specific
        if (onAuthFailed) {
          dispatch({
            type: onAuthFailed,
            payload: response.data,
          });
        }
      }
    } catch (error: any) {
      // console.log(
      //   'API Error',
      //   error.response && error.response.data ? error.response.data : error,
      // );

      // For General
      dispatch(
        actions.apiCallFailed(
          error.response && error.response.data ? error.response.data : error,
        ),
      );

      // For Specific
      if (onAuthFailed) {
        dispatch({
          type: onAuthFailed,
          payload:
            error.response && error.response.data ? error.response.data : error,
        });
      }
    }
  };

export default api;
