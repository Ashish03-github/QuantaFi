export interface statesData {
  name: string;
  state_code: string;
}
export interface countryData {
  iso2: string;
  iso3: string;
  name: string;
  states: statesData[];
}
export interface ICountryStatesRes {
  error: boolean;
  msg: string;
  data?: countryData[];
}
export interface ICountryStates {
  loading?: boolean;
  country?: ICountryStatesRes;
  error?: {
    status: 'fail';
    msg: string;
  };
}
