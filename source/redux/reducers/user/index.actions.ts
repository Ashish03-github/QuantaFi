import {fail, request, success} from '.';
import {apiCallBegan} from '../../actions/afterAuth';
import {IUserSignUp} from '../../actions/types';

export const getLoggedinUserDetails = () =>
  apiCallBegan({
    url: '/users/get-user',
    method: 'GET',
    data: {},
    onStart: request.type,
    onSuccess: success.type,
    onFailed: fail.type,
  });
