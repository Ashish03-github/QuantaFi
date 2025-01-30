export interface Address {
  addressLine1: string;
  addressLine2: string;
  city: string;
  country: string;
  state: string;
  zip: string;
}
export interface IUser {
  address: string;
  createdAt: string;
  dob: string;
  dobString: string;
  email: string;
  gender: string;
  name: string;
  phone: string;
  role: string;
  updatedAt: string;
  userDeviceID: string;
  __v: number;
  _id: string;
}

export interface IUserResp {
  status: 'success' | 'fail';
  data: {data: IUser};
}

export interface IUserState {
  loading?: boolean;
  user?: IUserResp;
  error?: {
    status: 'fail';
    msg: string;
  };
}
