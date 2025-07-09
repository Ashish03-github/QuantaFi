export interface IloginReq {
  email: string;
  password: string;
  // device_type: string;
  // unique_device_id: string;
  // device_id: string;
  // app_version: string;
}

export interface IloginWithApple {
  idToken:string,
  firstName:string,
  lastName:string
}

export interface IloginWithGoogleReq{
  idToken:string,
  firstName:string,
  lastName:string,
}
export interface IRegisterReq {
  email: string;
  otp: string;
  // device_type: string;
  // unique_device_id: string;
  // device_id: string;
  // app_version: string;
}
export interface UserDetailsState {
  status: 'success' | 'fail';
  token: string;
  data?: {
    user: {
      active: boolean;
      age: number;
      clinicID: string;
      createdAt: string;
      distance: number;
      dob: string;
      dobString: string;
      email: string;
      gender: string;
      latitude: string;
      longitude: string;
      name: string;
      passwordChangedAt: string;
      phone: string;
      photo: string;
      role: string;
      stripeCustomerID: string;
      updatedAt: string;
      uploadFolder: [];
      userDeviceID: string;
      __v: number;
      _id: string;
      clinic: {name: string; uploadFolder: []; _id: string};
      modules?: {
        fileSharing?: boolean;
        checkIn?: boolean;
        questionnaire?: boolean;
      };
    };
  };
}

interface IUser {
  __v: number;
  _id: string;
  access_token: string;
  city: string;
  country: string;
  created_at: string;
  currentLocation: {
    _id: string;
    date_time: string;
    latitude: string;
    longitude: string;
    speed: string;
  };
  email: string;
  first_name: string;
  image: string;
  image_url: string;
  is_featured: string;
  last_name: string;
  license: {
    _id: string;
    address: string;
    annual_king_salmon_stamp: string;
    dob: string;
    drivers_license: string;
    end_date: string;
    image: string;
    image_url: string;
    license_id: string;
    license_no: string;
    name: string;
    resident: string;
    start_date: string;
    thumb_image_url: string;
    year: string;
  };
  middle_name: string;
  original_otp: boolean;
  otp_code: string;
  otp_verify: string;
  phone_no: string;
  referral_code: string;
  signUpType: string;
  state: string;
  status: string;
  street_address1: string;
  strip_customer_id: string;
  updated_at: string;
  user_token: {
    __v: number;
    _id: string;
    access_token: string;
    app_version: string;
    created_at: string;
    device_id: string;
    device_type: string;
    is_logged_in: string;
    unique_device_id: string;
    updated_at: string;
    user_id: string;
  };
  user_type: string;
  username: string;
  zip_code: string;
}
export interface LoginSuccess {
  success: boolean;
  accessToken: string;
  message: string;
  refreshToken: string;
  emailVerified: boolean;
  newUser?: boolean;
}
export interface LoginError {
  message: string;
  success: boolean;
}
export interface LoginState {
  loading?: boolean;
  error?: LoginError;
  userDetails?: LoginSuccess;
}
