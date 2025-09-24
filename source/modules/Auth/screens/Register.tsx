import React from 'react';
import {ContentLogin} from '../../../components/common';
import {RegisterStep1, RegisterStep2} from '../components/page';
import useRegisterController from '../controllers/useRegisterController';

const RegisterScreen = () => {
  const {
    state,
    setState,
    resendCode,
    cuurentStep,
    loginReducer,
    handleRegister,
    registerAccount,
    handleResendCode,
    resendCodeLoading,
    handleVerifyEmail,
    registerAccountLoading,
  } = useRegisterController();

  return (
    <ContentLogin>
      {cuurentStep === 1 ? (
        <RegisterStep1
          testID="register-step-1"
          handleRegister={handleRegister}
          setState={setState}
          state={state}
          loading={registerAccountLoading}
        />
      ) : cuurentStep === 2 ? (
        <RegisterStep2
          testID="register-step-2"
          handleValidateCode={handleVerifyEmail}
          handleResendCode={handleResendCode}
          setState={setState}
          state={state}
          loading={resendCodeLoading || loginReducer.loading}
        />
      ) : null}
    </ContentLogin>
  );
};

export default RegisterScreen;
