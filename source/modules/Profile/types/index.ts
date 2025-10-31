import React from 'react';

export type BottomSheetType = '' | 'delete' | 'logout' | 'edit' | 'calendar';

export interface IProfileState {
  fname: {value: string; error: string};
  lname: {value: string; error: string};
  phone: {value: string; error: string};
}

export interface IPasswordState {
  current_pass: {value: string; error: string};
  new_pass: {value: string; error: string};
}

export interface ISaveProfileReq {
  firstName: string;
  lastName: string;
  phoneNumber: string;
}

export interface IUpdatePasswordPayload {
  currentPassword: string;
  newPassword: string;
}

export interface IDeleteResponse {
  message: string;
  success: boolean;
}

// Component Types
export interface IChangePasswordExpandableCard {
  password: IPasswordState;
  setPassword: React.Dispatch<React.SetStateAction<IPasswordState>>;
  onPress: () => void;
}

export interface IDeletesheet {
  setState: any;
  initialState: any;
  onPress: () => void;
  setCurrentBottomSheet: React.Dispatch<
    React.SetStateAction<'' | 'delete' | 'logout' | 'edit' | 'calendar'>
  >;
}

export interface ILogoutsheet {
  setState: any;
  initialState: any;
  setCurrentBottomSheet: React.Dispatch<
    React.SetStateAction<'' | 'delete' | 'logout' | 'edit' | 'calendar'>
  >;
}

export interface INotificationPreferenceExpandableCard {}

export interface ISecurityPreferenceExpandableCard {}

export interface IFingerprintExpandableCard {}

export interface ProfileCombinedSheetProps {
  currentBottomSheet: string;
  state: IProfileState;
  setState: React.Dispatch<React.SetStateAction<IProfileState>>;
  initialState: IProfileState;
  setCurrentBottomSheet: React.Dispatch<React.SetStateAction<BottomSheetType>>;
  handleSubmitProfileDetails: () => void;
  handleDeleteAccountPress: () => void;
}

export interface IUpdateUserInfo {
  state: IProfileState;
  setState: React.Dispatch<React.SetStateAction<IProfileState>>;
  initialState: IProfileState;
  setCurrentBottomSheet: React.Dispatch<React.SetStateAction<BottomSheetType>>;
  handleSubmitProfileDetails: any;
}

export interface IUserDetailsCard {
  loading: boolean;
  setCurrentBottomSheet: React.Dispatch<
    React.SetStateAction<'' | 'edit' | 'logout' | 'delete' | 'calendar'>
  >;
}

// Hook Types
export interface IPayload {
  currentPassword: string;
  newPassword: string;
}