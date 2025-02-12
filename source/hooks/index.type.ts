export interface dropDownProps {
  label: string;
  value: string;
}
export interface IForgotPasswordReq {
  email: string;
}
export interface IVerifyCodeReq {
  email: string;
  otp: string;
}
export interface IResetPasswordReq {
  email: string;
  newPassword: string;
}

export interface IForgotPasswordRes {
  data: boolean | {otp_code: number};
  message: string;
  success: boolean;
}
