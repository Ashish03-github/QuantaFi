import {PayloadAction, createSlice} from '@reduxjs/toolkit';
import {RootState} from '../../store';
import {APIErrorResp} from '../index.types';
import {ICountryStates, ICountryStatesRes} from './index.types';
import {recordError} from '../../../utils/log';

const initialState: ICountryStates = {
  loading: false,
};

const countrySlice = createSlice({
  name: 'boxes',
  initialState,
  reducers: {
    request: state => {
      state.loading = true;
    },
    success: (state, {payload}: {payload: ICountryStatesRes}) => {
      state.loading = false;
      state.country = payload;
      state.error = undefined;
    },
    reset: state => {
      // traceStoreReducer('User.reset');
      Object.assign(state, initialState);
    },
    fail: (state, action: PayloadAction<APIErrorResp>) => {
      state.loading = false;
      recordError(action.payload, 'User.fail');
      // traceStoreReducer('User.fail', data);
      state.error = {
        status: 'fail',
        msg: action.payload.message,
      };
    },
  },
});

export const {fail, request, success} = countrySlice.actions;

export const countryDataSlice = (state: RootState) => state.countries;

export default countrySlice.reducer;
