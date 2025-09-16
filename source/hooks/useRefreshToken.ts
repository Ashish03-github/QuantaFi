import React from 'react';
import {BASE_URL} from '../theme/variables';
import axios from 'axios';
import {jwtDecode} from 'jwt-decode';

const useRefreshToken = () => {
  const [verifyingToken, setVerifyingToken] = React.useState(false);

  const isExpiredToken = (token: string) => {
    let isExpired = false;
    const decodedToken = jwtDecode(token);
    const dateNow = new Date();

    if (decodedToken.exp && decodedToken.exp * 1000 < dateNow.getTime())
      {isExpired = true;}

    return isExpired;
  };

  const verifyToken = async (token: string) => {
    try {
      setVerifyingToken(true);
      const config = {
        url: `${BASE_URL + '/auth/refresh-token'}`,
        method: 'POST',
        data: {},
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + token,
        },
      };
      const response = await axios(config);
      setVerifyingToken(false);
      return response.data;
    } catch (error) {
      // console.log('Could not refresh token', error);
      return {success: false, message: 'Could not refresh token'};
    }
  };
  return {verifyingToken, verifyToken, isExpiredToken};
};

export default useRefreshToken;
