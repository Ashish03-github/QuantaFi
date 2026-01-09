import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { IUserResp, IUserState } from './index.types';
import { RootState } from '../../store';
import { recordError, traceStoreReducer } from '../../../utils/log';
import { APIErrorResp } from '../index.types';
import { storeUserData } from '../login/index.action';
import analyticsService from '../../../utils/analytics/AnalyticsService';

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

      // Track user data analytics
      if (action.payload.userProfile) {
        const userProfile = action.payload.userProfile;

        // Set user ID for analytics
        analyticsService.setUserId(userProfile._id);
        // Log user profile fetch event with available event name
        analyticsService.logEvent('login', {
          user_id: userProfile._id,
          email: userProfile.email,
          profile_fetched: true,
          timestamp: new Date().toISOString(),
        });
      }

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

      // Track user data fetch from storage analytics
      if (action.payload.userProfile) {
        const userProfile = action.payload.userProfile;

        // Set user ID for analytics
        analyticsService.setUserId(userProfile._id);

        // Log user profile fetch from storage event
        analyticsService.logEvent('login', {
          user_id: userProfile._id,
          email: userProfile.email,
          from_storage: true,
          timestamp: new Date().toISOString(),
        });
      }
    },
    resetLoggedInData: state => {
      // traceStoreReducer('User.reset');
      // Object.assign(state, initialState);
      state.loading = false;
      state.error = undefined;
      state.user = undefined;

      // Track user data reset analytics
      analyticsService.logEvent('logout', {
        data_reset: true,
        timestamp: new Date().toISOString(),
      });
    },
    fail: (state, action: PayloadAction<APIErrorResp>) => {
      state.loading = false;
      recordError(action.payload, 'User.fail');
      // traceStoreReducer('User.fail', action.payload);
      state.error = action.payload;

      // Track user data fetch failure analytics
      analyticsService.logEvent('login', {
        profile_fetch_failed: true,
        error_message: action.payload.message,
        timestamp: new Date().toISOString(),
      });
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
