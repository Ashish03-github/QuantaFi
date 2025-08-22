import React from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {registerUser} from '../../../redux/reducers/login/index.action';
import {ContentLogin} from '../../../components/common';
import {RegisterStep1, RegisterStep2} from '../components/page';
import {validateEmail, validatePassword} from '../../../utils/validations';
import {useRegisterAccount, useResendCode} from '../../../hooks';
import {RootState} from '../../../redux/store';

const RegisterScreen = () => {
  const dispatch = useDispatch();

  const [cuurentStep, setCurrentStep] = React.useState<number>(1);
  const [state, setState] = React.useState({
    email: {value: '', error: ''},
    code: {value: '', error: ''},
    password: {value: '', error: ''},
  });

  const loginReducer = useSelector((state: RootState) => state.loginReducer);
  const {registerAccountLoading, registerAccount} = useRegisterAccount();
  const {resendCodeLoading, resendCode} = useResendCode();

  React.useEffect(() => {
    if (
      !loginReducer.loading &&
      !loginReducer.error?.success &&
      loginReducer.error?.message
    ) {
      setState(prevVal => ({
        ...prevVal,
        code: {
          ...prevVal.code,
          error: loginReducer.error?.message ? loginReducer.error?.message : '',
        },
      }));
    }
  }, [loginReducer]);

  const handleRegister = async () => {
    if (!validateEmail(state.email.value)) {
      setState(prevVal => ({
        ...prevVal,
        email: {
          value: prevVal.email.value,
          error: 'Please enter valid email address',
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
      const data = await registerAccount({
        email: state.email.value,
        password: state.password.value,
      });
      if (data?.success) {
        setCurrentStep(prevVal => prevVal + 1);
        setState(prevVal => ({
          ...prevVal,
          code: {
            value: '',
            // value: data.otp,
            error: '',
          },
        }));
      }
    }
  };

  const handleVerifyEmail = async () => {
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
      dispatch(
        registerUser(
          {
            email: state.email.value,
            otp: state.code.value,
          },
          true,
        ),
      );
    }
  };

  const handleResendCode = async () => {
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
