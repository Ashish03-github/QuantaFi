import React from 'react';
import {useFocusEffect} from '@react-navigation/native';
import {ContentLogin} from '../../../components/common';
import {
  ForgotPasswordStep1,
  ForgotPasswordStep2,
  ForgotPasswordStep3,
} from '../components/page';
import useForgetController from '../controllers/useForgetController';

const ForgotPasswordScreen = () => {
  const {
    state,
    setState,
    currentStep,
    resendCodeLoading,
    verifyCodeLoading,
    handleVerifyCode,
    handleVerifyEmail,
    handleResendEmail,
    changePasswordLoading,
    forgotPasswordLoading,
    handleChangePassword,
    resetForgotPasswordFlow,
  } = useForgetController();

  useFocusEffect(
    React.useCallback(() => {
      resetForgotPasswordFlow();
    }, [resetForgotPasswordFlow]),
  );

  return (
    <ContentLogin>
      {currentStep === 1 ? (
        <ForgotPasswordStep1
          handleVerifyEmail={handleVerifyEmail}
          setState={setState}
          state={state}
          loading={forgotPasswordLoading}
        />
      ) : currentStep === 2 ? (
        <ForgotPasswordStep2
          handleVerifyCode={handleVerifyCode}
          handleResendCode={handleResendEmail}
          setState={setState}
          state={state}
          loading={verifyCodeLoading || resendCodeLoading}
        />
      ) : currentStep === 3 ? (
        <ForgotPasswordStep3
          state={state}
          setState={setState}
          loading={changePasswordLoading}
          handleChangePassword={handleChangePassword}
        />
      ) : null}
    </ContentLogin>
  );
};

export default ForgotPasswordScreen;
