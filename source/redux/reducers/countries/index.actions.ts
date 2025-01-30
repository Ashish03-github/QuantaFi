import {fail, request, success} from '.';
import {externalApiCallBegan} from '../../actions/externalApi';

export const getCountries = () =>
  externalApiCallBegan({
    url: '/countries/states',
    baseUrl: 'https://countriesnow.space/api/v0.1',
    method: 'GET',
    data: {},
    onStart: request.type,
    onSuccess: success.type,
    onFailed: fail.type,
  });
