export interface IRegisterAccountReq {
  email: string;
  password: string;
}

export interface IRegisterAccountRes {
  success: boolean;
  message: string;
  otp: string;
}

export interface IForgotPasswordReq {
  email?: string;
}

export interface IVerifyCodeReq {
  email?: string;
  otp: string;
}

export interface IResetPasswordReq {
  email: string;
  newPassword: string;
}

export interface IForgotPasswordRes {
  data: boolean | { otp_code: number };
  otp: string;
  message: string;
  success: boolean;
}


export interface LoginState {
  email: { value: string; error: string };
  password: { value: string; error: string };
}

export interface LoginValidationResult {
  isValid: boolean;
  errors: {
    email?: string;
    password?: string;
  };
}

export interface GoogleSignInResult {
  success: boolean;
  data?: {
    idToken: string;
    firstName: string;
    lastName: string;
  };
  error?: string;
}

export interface AppleSignInResult {
  success: boolean;
  data?: {
    idToken: string;
    firstName: string;
    lastName: string;
  };
  error?: string;
}

// Auth social sign-in types
export interface UserDetails {
  id?: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  avatarUrl?: string;
  accessToken?: string;
  idToken?: string;
}

export interface SignInWithGoogleResponse {
  success: boolean;
  message: string;
  user: UserDetails;
}


