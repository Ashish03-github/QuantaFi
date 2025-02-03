export interface IState {
  email: {
    value: string;
    error: boolean;
  };
  password: {
    value: string;
    error: boolean;
  };
}
export interface IForgotPasswordState {
  email: {
    value: string;
    error: boolean;
  };
  password: {
    value: string;
    error: boolean;
  };
  code: {
    value: string;
    error: boolean;
  };
}
