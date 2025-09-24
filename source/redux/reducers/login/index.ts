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

      // Track successful login
      analyticsService.logLogin('email', true);
      if (action.payload.userProfile?._id) {
        analyticsService.setUserId(action.payload.userProfile._id);
      }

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

      // Track login data fetch from storage - no need for analytics here as it's just restoring session
    },
    verifyNewUserEmail: (state, action: PayloadAction<boolean>) => {
      state.loading = false;
      state.error = undefined;
      if (state.userDetails) {
        state.userDetails.emailVerified = action.payload;

        // Email verification is tracked separately if needed
        console.log(`Email verification: ${action.payload}`);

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

      // New user flag tracking can be added if needed
    },
    fail: (state, action: PayloadAction<LoginError>) => {
      state.loading = false;
      state.userDetails = undefined;
      state.error = action.payload;
      recordError(action.payload, 'Login.fail');

      // Track login failure
      analyticsService.logEvent('login_failure', { 
        method: 'email', 
        reason: action.payload.message || 'Login failed' 
      });

      if (action.payload.message && action.payload.message.toLowerCase().includes('too many requests')) {
        Alert.alert('Limit Reached', action.payload.message);
      }
    },
    logout: (state, action) => {
      state.loading = false;
      state.error = undefined;
      state.userDetails = undefined;
      
      // Track logout
      analyticsService.logLogout();
      analyticsService.clearUserData();
      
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
