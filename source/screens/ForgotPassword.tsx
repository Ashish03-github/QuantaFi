import React from 'react';
import {ContentLogin} from '../components/common';
import {
  ForgotPasswordStep1,
  ForgotPasswordStep2,
  ForgotPasswordStep3,
} from '../components/pages/PreAuth';
import {validateEmail, validatePassword} from '../utils/validations';
import {IForgotPasswordState} from '../components/pages/PreAuth/index.type';

const ForgotPasswordScreen = () => {
  const [cuurentStep, setCurrentStep] = React.useState<number>(1);
  const [state, setState] = React.useState<IForgotPasswordState>({
    email: {value: '', error: false},
    code: {value: '', error: false},
    password: {value: '', error: false},
  });

  const handleVerifyEmail = async () => {
    if (!validateEmail(state.email.value)) {
      setState(prevVal => ({
        ...prevVal,
        email: {value: prevVal.email.value, error: true},
      }));
    } else {
      setCurrentStep(prevVal => prevVal + 1);
    }
  };

  const handleVerifyCode = async () => {
    if (!validateEmail(state.email.value)) {
      setState(prevVal => ({
        ...prevVal,
        email: {value: prevVal.email.value, error: true},
      }));
    } else if (state.code.value.length !== 6) {
      setState(prevVal => ({
        ...prevVal,
        code: {value: prevVal.code.value, error: true},
      }));
    } else {
      setCurrentStep(prevVal => prevVal + 1);
    }
  };

  const handleChangePassword = async () => {
    if (!validateEmail(state.email.value)) {
      setState(prevVal => ({
        ...prevVal,
        email: {value: prevVal.email.value, error: true},
      }));
    } else if (state.code.value.length !== 6) {
      setState(prevVal => ({
        ...prevVal,
        code: {value: prevVal.code.value, error: true},
      }));
    } else if (!validatePassword(state.password.value)) {
      setState(prevVal => ({
        ...prevVal,
        password: {value: prevVal.password.value, error: true},
      }));
    } else {
      setCurrentStep(1);
    }
  };

  return (
    <ContentLogin>
      {cuurentStep === 1 ? (
        <ForgotPasswordStep1
          handleVerifyEmail={handleVerifyEmail}
          setState={setState}
          state={state}
        />
      ) : cuurentStep === 2 ? (
        <ForgotPasswordStep2
          handleVerifyCode={handleVerifyCode}
          setState={setState}
          state={state}
        />
      ) : cuurentStep === 3 ? (
        <ForgotPasswordStep3
          handleChangePassword={handleChangePassword}
          setState={setState}
          state={state}
        />
      ) : null}
    </ContentLogin>
  );
};

export default ForgotPasswordScreen;
