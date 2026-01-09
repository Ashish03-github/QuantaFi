import React from 'react';
import {render, fireEvent, waitFor} from '@testing-library/react-native';
import { ForgotPasswordScreen } from '../../../source/screens';
import {useNavigation} from '@react-navigation/native';
import { createMockStore } from '../../__mocks__/mockStore';
import { Provider } from 'react-redux';

// Mock hooks
jest.mock('../../../source/hooks/useCheckEmail', () => () => ({
  forgotPasswordLoading: false,
  checkEmail: jest.fn(() => Promise.resolve({success: true, otp: '123456'})),
}));

jest.mock('../../../source/hooks/useResendCode', () => () => ({
  resendCodeLoading: false,
  resendCode: jest.fn(() => Promise.resolve({success: true, otp: '654321'})),
}));

jest.mock('../../../source/hooks/useVerifyCode', () => () => ({
  verifyCodeLoading: false,
  verifyCode: jest.fn(() => Promise.resolve({success: true})),
}));

jest.mock('../../../source/hooks/useChangeForgotPassword', () => () => ({
  changePasswordLoading: false,
  changePassword: jest.fn(() => Promise.resolve({success: true})),
}));

jest.mock('@react-navigation/native', () => ({
  useNavigation: jest.fn(),
  useFocusEffect: jest.fn((cb) => cb()),
}));

// Mock step components
// require('../../../source/components/pages/PreAuth')
jest.mock('../../../source/module/Auth/components/page', () => {
  const React = require('react');
  const { TextInput, Button, Text } = require('react-native');

  return {
    ForgotPasswordStep1: ({ handleVerifyEmail, setState, state }: any) => (
      <>
        <Text>Step 1</Text>
        <TextInput
          testID="email-input"
          value={state.email.value}
          onChangeText={(val:any) =>
            setState((prev: any) => ({
              ...prev,
              email: { value: val, error: '' },
            }))
          }
        />
        <Button testID="verify-email-btn" onPress={handleVerifyEmail} title="Verify Email" />
      </>
    ),

    ForgotPasswordStep2: ({ handleVerifyCode, handleResendCode, setState, state }: any) => (
      <>
        <Text>Step 2</Text>
        <TextInput
          testID="code-input"
          value={state.code.value}
          onChangeText={(val:any) =>
            setState((prev: any) => ({
              ...prev,
              code: { value: val, error: '' },
            }))
          }
        />
        <Button testID="verify-code-btn" onPress={handleVerifyCode} title="Verify Code" />
        <Button testID="resend-code-btn" onPress={handleResendCode} title="Resend Code" />
      </>
    ),

    ForgotPasswordStep3: ({ handleChangePassword, setState, state }: any) => (
      <>
        <Text>Step 3</Text>
        <TextInput
          testID="password-input"
          value={state.password.value}
          onChangeText={(val:any) =>
            setState((prev: any) => ({
              ...prev,
              password: { value: val, error: '' },
            }))
          }
        />
        <Button testID="change-password-btn" onPress={handleChangePassword} title="Change Password" />
      </>
    ),
  };
});

const wrapper  = (childeren:React.ReactNode) =>{
    const store = createMockStore();
    return render(
        <Provider store={store}>
            { childeren }
        </Provider>
    );
};


describe('ForgotPasswordScreen', () => {
  const mockNavigate = jest.fn();
  beforeEach(() => {
    (useNavigation as jest.Mock).mockReturnValue({navigate: mockNavigate});
  });

  it('should complete all forgot password steps successfully', async () => {
    const {getByTestId, queryByText} = wrapper(<ForgotPasswordScreen />);

    // Step 1
    const emailInput = getByTestId('email-input');
    fireEvent.changeText(emailInput, 'test@example.com');

    const verifyEmailBtn = getByTestId('verify-email-btn');
    fireEvent.press(verifyEmailBtn);

    await waitFor(() => {
      expect(queryByText('Step 2')).toBeTruthy();
    });

    // Step 2
    const codeInput = getByTestId('code-input');
    fireEvent.changeText(codeInput, '123456');

    const verifyCodeBtn = getByTestId('verify-code-btn');
    fireEvent.press(verifyCodeBtn);

    await waitFor(() => {
      expect(queryByText('Step 3')).toBeTruthy();
    });

    // Step 3
    const passwordInput = getByTestId('password-input');
    fireEvent.changeText(passwordInput, 'Test@1234');

    const changePasswordBtn = getByTestId('change-password-btn');
    fireEvent.press(changePasswordBtn);

    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith('Login', {email: 'test@example.com'});
    });
  });
});
