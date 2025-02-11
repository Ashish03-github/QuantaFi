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

const ForgotPasswordScreen = () => {
  const navigation = useNavigation<DrawerNavigation>();
  const [cuurentStep, setCurrentStep] = React.useState<number>(1);
  const [state, setState] = React.useState<IForgotPasswordState>({
    email: {value: 'test@test.com', error: ''},
    code: {value: '123456', error: ''},
    password: {value: 'Test@123', error: ''},
  });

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
      setCurrentStep(prevVal => prevVal + 1);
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
      setCurrentStep(prevVal => prevVal + 1);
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
      navigation.navigate('Welcome');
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
