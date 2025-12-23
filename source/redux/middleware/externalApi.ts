import axios from 'axios';
import * as actions from '../actions/externalApi';

const externalApi =
  ({dispatch}: any) =>
  (next: any) =>
  async (action: any) => {
    if (action.type !== actions.externalApiCallBegan.type) {return next(action);}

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

    if (onStart) {dispatch({type: onStart});}
    next(action);

    try {
      if (onUpdateToken) {dispatch({type: onUpdateToken, payload: data});}

      if (onReset) {dispatch({type: onReset, payload: null});}

      const config = {
        url: baseUrl + url,
        method,
        data,
        headers: {
          'Content-Type': 'application/json',
        },
      };

      const response = await axios(config);

      if (onSuccess) {dispatch({type: onSuccess, payload: response.data});}
    } catch (error: any) {
      const newError =
        error.response && error.response.data ? error.response.data : error;
      // console.log('API Error', newError);
      if (newError.statusCode === 401) {
        dispatch({type: onFailed, payload: newError});
      }

      // For General
      dispatch(actions.externalApiCallFailed(newError));

      // For Specific
      if (onFailed)
        {dispatch({
          type: onFailed,
          payload: newError,
        });}
    }
  };

export default externalApi;
