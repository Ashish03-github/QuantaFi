export interface Address {
  addressLine1: string;
  addressLine2: string;
  city: string;
  country: string;
  state: string;
  zip: string;
}
export interface IUser {
  createdAt: string;
  email: string;
  firstName?: string;
  lastName?: string;
  phoneNumber?: string;
  _id: string;
  notificationMethods: string[];
}

export interface IUserResp {
  success: boolean;
  message: string;
  userProfile: IUser;
}

export interface IUserState {
  loading?: boolean;
  user?: IUserResp;
  error?: {
    success: boolean;
    message: string;
  };
}
