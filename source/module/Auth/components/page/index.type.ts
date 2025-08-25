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
    error: string;
  };
  password: {
    value: string;
    error: string;
  };
  code: {
    value: string;
    error: string;
  };
}


