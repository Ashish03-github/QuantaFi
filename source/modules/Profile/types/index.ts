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
