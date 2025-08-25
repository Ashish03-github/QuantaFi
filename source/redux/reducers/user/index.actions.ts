import { fail, request, success } from './index';
import { apiCallBegan } from '../../actions/afterAuth';
import { IUserSignUp } from '../../actions/types';

export const getLoggedinUserDetails = () =>
  apiCallBegan({
    url: '/auth/profile',
    method: 'GET',
    data: {},
    onStart: request.type,
    onSuccess: success.type,
    onFailed: fail.type,
  });
