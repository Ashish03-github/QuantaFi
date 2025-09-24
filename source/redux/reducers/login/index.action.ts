// import EncryptedStorage from 'react-native-encrypted-storage';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { apiCallBegan } from '../../actions/api';
import { logout, request, success, fail } from './index';
import { RootState } from '../../store';
import { IloginReq, IloginWithApple, IloginWithGoogleReq, IRegisterReq } from './index.types';

export async function storeUserData(data: object, storeName?: string) {
  try {
    await AsyncStorage.setItem(
      storeName ? storeName : 'loginData',
      JSON.stringify(data),
    );
    return { status: true };
  } catch (error) {
    // There was an error on the native side
    // console.log('Could not save data to device storage', error);
    return { status: false };
  }
}

export const retrieveUserData = async (storeName?: string) => {
  try {
    const data = await AsyncStorage.getItem(
      storeName ? storeName : 'loginData',
    );

    if (data !== undefined) {
      return data !== null ? JSON.parse(data) : {};
    }
  } catch (error) {
    // There was an error on the native side
    // console.log('Could not retrieve data from device storage', error);
    return { status: false };
  }
};

async function removeUserSession() {
  try {
    await AsyncStorage.removeItem('loginData');
    // Congrats! You've just removed your first value!
  } catch (error) {
    // There was an error on the native side
  }
}

export async function clearStorage() {
  try {
    await AsyncStorage.clear();
    return { status: true };
  } catch (error) {
    // There was an error on the native side
    // console.log('Could not clear data from device storage', error);
    return { status: false };
  }
}
export const loginSliceValue = (state: RootState) => state.loginReducer;
const loggedInUserSlice = (state: RootState) => state.loggedInUser;

export const loginUser = (formData: IloginReq, newUser?: boolean) =>
  apiCallBegan({
    url: '/auth/login',
    method: 'POST',
    data: { formData, newUser },
    onAuthStart: request.type,
    onAuthSuccess: success.type,
    onAuthFailed: fail.type,
  });

export const loginWithGoogle = (formData: IloginWithGoogleReq, newUser?: boolean) =>
  apiCallBegan({
    url: '/auth/google',
    method: 'POST',
    data: { formData, newUser },
    onAuthStart: request.type,
    onAuthSuccess: success.type,
    onAuthFailed: fail.type,
  });

export const loginWithApple = (formData: IloginWithApple, newUser?: boolean) =>
  apiCallBegan({
    url: '/auth/apple',
    method: 'POST',
    data: { formData, newUser },
    onAuthStart: request.type,
    onAuthSuccess: success.type,
    onAuthFailed: fail.type,
  });
export const registerUser = (formData: IRegisterReq, newUser?: boolean) =>
  apiCallBegan({
    url: '/auth/verify-email',
    method: 'POST',
    data: { formData, newUser },
    onAuthStart: request.type,
    onAuthSuccess: success.type,
    onAuthFailed: fail.type,
  });

export const registerUserWithGoogle = (formData: IloginWithGoogleReq, newUser?: boolean) =>
  apiCallBegan({
    url: '/auth/google',
    method: 'POST',
    data: { formData, newUser },
    onAuthStart: request.type,
    onAuthSuccess: success.type,
    onAuthFailed: fail.type,
  });
export const logoutUser = () =>
  apiCallBegan({
    onAuthReset: logout.type,
  });
