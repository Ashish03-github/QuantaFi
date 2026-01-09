import { Platform } from 'react-native';
import DeviceInfo from 'react-native-device-info';
import axios from 'axios';
import * as actions from '../actions/afterAuth';
import { BASE_URL } from '../../theme/variables';
// import constants from '../../constants';

const deviceInfo = DeviceInfo.getVersion();
const platform = Platform.OS === 'android' ? 'android' : 'ios';
const utcTimeOffset = new Date().getTimezoneOffset();

const api =
  ({ dispatch, getState }: any) =>
    (next: any) =>
      async (action: any) => {
        if (action.type !== actions.apiCallBegan.type) {return next(action);}

        const {
          url,
          baseUrl,
          method,
          data,
          onStart,
          onSuccess,
          onFailed,
          onReset,
          onUploadProgress,
          onUpdateToken,
          onCancel,
        } = action.payload;

        if (onStart) {dispatch({ type: onStart });}
        next(action);

        try {
          const {
            loginReducer: { userDetails },
          } = getState();

          if (onUpdateToken) {dispatch({ type: onUpdateToken, payload: data });}

          if (onReset) {dispatch({ type: onReset, payload: null });}

          /* const config = {
            url: BASE_URL + url,
            method,
            data,
            headers: {
              'Content-Type': 'application/json',
              Authorization: '',
            },
            // cancelToken: onCancel ? onCancel.token : undefined,
            // onUploadProgress: onUploadProgress
            //   ? progress => onUploadProgress(progress.loaded / progress.total)
            //   : undefined,
          }; */

          const config = {
            url: BASE_URL + url,
            method,
            data: data.formData,
            headers: { 'Content-Type': 'application/json', Authorization: '' },
            params: {
              offset: utcTimeOffset,
              os: platform,
              version: deviceInfo,
            },
          };

          if (userDetails?.accessToken) {
            config.headers.Authorization = 'Bearer ' + userDetails.accessToken;
          }
          // console.log(config);

          const response = await axios(config);

          if (onSuccess) {dispatch({ type: onSuccess, payload: response.data });}
        } catch (error: any) {
          const newError =
            error.response && error.response.data ? error.response.data : error;
          // console.log('API Error', newError);
          if (newError.statusCode === 401) {
            dispatch({ type: onFailed, payload: newError });
          }

          // For General
          dispatch(actions.apiCallFailed(newError));

          // For Specific
          if (onFailed)
            {dispatch({
              type: onFailed,
              payload: newError,
            });}
        }
      };

export default api;
