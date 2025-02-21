export interface dropDownProps {
  label: string;
  value: string;
}
export interface IRegisterAccountReq {
  email: string;
  password: string;
}
export interface IRegisterAccountRes {
  success: boolean;
  message: string;
}
export interface IForgotPasswordReq {
  email?: string;
}
export interface IVerifyCodeReq {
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
export interface ISaveProfileReq {
  firstName?: string;
  lastName?: string;
  phoneNumber?: string;
  password?: string;
}
export interface ISaveBudgetReq {
  period: string;
  month: string;
  year: number;
  totalBudget?: number;
  categories?: {name: string; amount: string}[];
}
export interface ICategoriesRes {
  categories: string[];
  success: boolean;
  message: string;
}
