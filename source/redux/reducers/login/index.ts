import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import { LoginError, LoginState, LoginSuccess } from './index.types';
import { storeUserData, clearStorage } from './index.action';
import { RootState } from '../../store';
import { recordError } from '../../../utils/log';
import { Alert } from 'react-native';
import analyticsService from '../../../utils/analytics/AnalyticsService';

const initialState: LoginState = {
  loading: false,
};

export const loginSlice = createSlice({
  name: 'userLogin',
  initialState,
  reducers: {
    request: state => {
      state.loading = true;
    },
    success: (state, action: PayloadAction<LoginSuccess>) => {
      state.loading = false;
      state.error = undefined;
      state.userDetails = action.payload;
      // console.log("After Login =>", action.payload)

      // Track login analytics
      analyticsService.logEvent('login', {
        success: true,
        method: 'email',
        timestamp: new Date().toISOString()
      });

      storeUserData(action.payload)
        .then(res =>
          console.log(
            'Login Successful and saved data to storage.',
            res.status,
          ),
        )
        .catch(err =>
          console.log(
            'Login Successful but could not save data to device storage',
          ),
        );
    },
    fetchLoginSuccess: (state, action: PayloadAction<LoginSuccess>) => {
      state.loading = false;
      state.error = undefined;
      state.userDetails = action.payload;
      console.log('Fetched login data from storage');

      // Track login data fetch from storage analytics
      analyticsService.logEvent('login', {
        from_storage: true,
        timestamp: new Date().toISOString()
      });
    },
    verifyNewUserEmail: (state, action: PayloadAction<boolean>) => {
      state.loading = false;
      state.error = undefined;
      if (state.userDetails) {
        state.userDetails.emailVerified = action.payload;

        // Track email verification analytics
        analyticsService.logEvent('login', {
          email_verified: action.payload,
          timestamp: new Date().toISOString()
        });

        storeUserData(state.userDetails)
          .then(res => console.log('Verified user email', res.status))
          .catch(err =>
            console.log(
              'Email verified but could not save data to device storage',
            ),
          );
      }
    },
    turnOffNewUser: (state, action: PayloadAction<LoginSuccess>) => {
      state.loading = false;
      state.error = undefined;
      state.userDetails = action.payload;
      console.log('Turned off new user flag');

      // Track new user flag turned off analytics
      analyticsService.logEvent('login', {
        new_user_flag_off: true,
        timestamp: new Date().toISOString()
      });
    },
    fail: (state, action: PayloadAction<LoginError>) => {
      state.loading = false;
      state.userDetails = undefined;
      state.error = action.payload;
      recordError(action.payload, 'Login.fail');

      // Track login failure analytics
      analyticsService.logEvent('login', {
        success: false,
        error_message: action.payload.message,
        timestamp: new Date().toISOString()
      });

      if (action.payload.message && action.payload.message.toLowerCase().includes('too many requests')) {
        Alert.alert('Limit Reached', action.payload.message);
      }
    },
    logout: (state, action) => {
      state.loading = false;
      state.error = undefined;
      state.userDetails = undefined;
      clearStorage()
        .then(res => console.log('Logout Successful', res.status))
        .catch(err => console.log('There is an issue with clearing logout'));
    },
  },
});

// Action creators are generated for each case reducer function
export const {
  request,
  success,
  fetchLoginSuccess,
  turnOffNewUser,
  verifyNewUserEmail,
  fail,
  logout,
} = loginSlice.actions;

export const loginUserSliceValue = (state: RootState) => state.loginReducer;

export default loginSlice.reducer;
