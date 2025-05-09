import React from 'react';
import {ContentLogin} from '../components/common';
import {useNavigation} from '@react-navigation/native';
import {DrawerNavigation} from '../navigation';
import {
  ForgotPasswordStep1,
  ForgotPasswordStep2,
  ForgotPasswordStep3,
} from '../components/pages/PreAuth';
import {validateEmail, validatePassword} from '../utils/validations';
import {IForgotPasswordState} from '../components/pages/PreAuth/index.type';
import {useCheckEmail, useVerifyCode} from '../hooks';
import useChangeForgotPassword from '../hooks/useChangeForgotPassword';
import useResendCode from '../hooks/useResendCode';

const ForgotPasswordScreen = () => {
  const navigation = useNavigation<DrawerNavigation>();
  const [cuurentStep, setCurrentStep] = React.useState<number>(1);
  const [state, setState] = React.useState<IForgotPasswordState>({
    email: {value: '', error: ''},
    code: {value: '', error: ''},
    password: {value: '', error: ''},
  });

  const {forgotPasswordLoading, checkEmail} = useCheckEmail();
  const {resendCodeLoading, resendCode} = useResendCode();
  const {verifyCodeLoading, verifyCode} = useVerifyCode();
  const {changePasswordLoading, changePassword} = useChangeForgotPassword();

  const handleVerifyEmail = async () => {
    if (!validateEmail(state.email.value)) {
      setState(prevVal => ({
        ...prevVal,
        email: {
          value: prevVal.email.value,
          error: 'Please enter valid email address',
        },
      }));
    } else {
      const data = await checkEmail({email: state.email.value});
      if (data?.success) {
        setCurrentStep(prevVal => prevVal + 1);
        setState(prevVal => ({
          ...prevVal,
          code: {
            value: data.otp,
            error: '',
          },
        }));
      }
    }
  };
  const handleResendEmail = async () => {
    if (!validateEmail(state.email.value)) {
      setState(prevVal => ({
        ...prevVal,
        email: {
          value: prevVal.email.value,
          error: 'Please enter valid email address',
        },
      }));
    } else {
      const data = await resendCode({email: state.email.value});
      if (data?.success) {
        setState(prevVal => ({
          ...prevVal,
          code: {
            value: data.otp,
            error: '',
          },
        }));
      }
    }
  };

  const handleVerifyCode = async () => {
    if (!validateEmail(state.email.value)) {
      setState(prevVal => ({
        ...prevVal,
        email: {
          value: prevVal.email.value,
          error: 'Please enter valid email address',
        },
      }));
    } else if (state.code.value.length !== 6) {
      setState(prevVal => ({
        ...prevVal,
        code: {
          value: prevVal.code.value,
          error: 'Please enter valid secure code',
        },
      }));
    } else {
      const data = await verifyCode({
        email: state.email.value,
        otp: state.code.value,
      });
      if (data?.success) {
        setCurrentStep(prevVal => prevVal + 1);
        setState(prevVal => ({
          ...prevVal,
          code: {
            value: data.otp,
            error: '',
          },
        }));
      }
    }
  };

  const handleChangePassword = async () => {
    if (!validateEmail(state.email.value)) {
      setState(prevVal => ({
        ...prevVal,
        email: {
          value: prevVal.email.value,
          error: 'Please enter valid email address',
        },
      }));
    } else if (state.code.value.length !== 6) {
      setState(prevVal => ({
        ...prevVal,
        code: {
          value: prevVal.code.value,
          error: 'Please enter valid secure code',
        },
      }));
    } else if (!validatePassword(state.password.value)) {
      setState(prevVal => ({
        ...prevVal,
        password: {
          value: prevVal.password.value,
          error:
            'Password must be at least 8 characters long and must contain at least one numeric, special character, one lowercase letter and one uppercase letter.',
        },
      }));
    } else {
      const data = await changePassword({
        email: state.email.value,
        newPassword: state.password.value,
      });
      if (data?.success) {
        navigation.navigate('Login', {email: state.email.value});
      }
    }
  };

  return (
    <ContentLogin>
      {cuurentStep === 1 ? (
        <ForgotPasswordStep1
          handleVerifyEmail={handleVerifyEmail}
          setState={setState}
          state={state}
          loading={forgotPasswordLoading}
        />
      ) : cuurentStep === 2 ? (
        <ForgotPasswordStep2
          handleVerifyCode={handleVerifyCode}
          handleResendCode={handleResendEmail}
          setState={setState}
          state={state}
          loading={verifyCodeLoading || resendCodeLoading}
        />
      ) : cuurentStep === 3 ? (
        <ForgotPasswordStep3
          handleChangePassword={handleChangePassword}
          setState={setState}
          state={state}
          loading={changePasswordLoading}
        />
      ) : null}
    </ContentLogin>
  );
};

export default ForgotPasswordScreen;
