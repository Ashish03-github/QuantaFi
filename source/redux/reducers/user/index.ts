import {PayloadAction, createSlice} from '@reduxjs/toolkit';
import {IUserResp, IUserState} from './index.types';
import {RootState} from '../../store';
import {recordError, traceStoreReducer} from '../../../utils/log';
import {APIErrorResp} from '../index.types';
import {storeUserData} from '../login/index.action';

const initialState: IUserState = {
  loading: false,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    request: state => {
      // traceStoreReducer('User.request');
      state.loading = true;
    },
    success: (state, action: PayloadAction<IUserResp>) => {
      traceStoreReducer('User.Success', action.payload);
      state.loading = false;
      state.user = action.payload;
      state.error = undefined;

      storeUserData(action.payload, 'loginInfo')
        .then(res =>
          console.log('Logged in user data saved data to storage.', res.status),
        )
        .catch(err =>
          console.log(
            'Fetched logged in user data but could not save data to device storage',
          ),
        );
    },
    fetchLoggedInUserData: (state, action: PayloadAction<IUserResp>) => {
      state.loading = false;
      state.error = undefined;
      state.user = action.payload;
      console.log('Fetched logged in user data from storage');
    },
    resetLoggedInData: state => {
      // traceStoreReducer('User.reset');
      // Object.assign(state, initialState);
      state.loading = false;
      state.error = undefined;
      state.user = undefined;
    },
    fail: (state, action: PayloadAction<APIErrorResp>) => {
      state.loading = false;
      recordError(action.payload, 'User.fail');
      // traceStoreReducer('User.fail', action.payload);
      state.error = action.payload;
    },
  },
});

export const {
  fail,
  request,
  success,
  fetchLoggedInUserData,
  resetLoggedInData,
} = userSlice.actions;

export const loggedInUserSliceValue = (state: RootState) => state.loggedInUser;

export default userSlice.reducer;
