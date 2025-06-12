import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { RegisterScreen } from '../../../source/screens';
import * as redux from 'react-redux';
import * as hooks from '../../../source/hooks'


let themeDir = require('../../../source/hooks/useTheme')
jest.mock( themeDir , () => ({
   __esModule: true,
  useTheme: () => ({
    Colors: {
      preAuthGradient: ['#000000', '#ffffff'],
    },
    Layout: {
      fill: { flex: 1 },
      alignItemsCenter: { alignItems: 'center' },
      justifyContentEnd: { justifyContent: 'flex-end' },
      fullWidth: { width: '100%' },
      fullHeight: { height: '100%' },
    },
  }),
}));
// Mock Redux hooks
jest.spyOn(redux, 'useDispatch').mockReturnValue(jest.fn());
jest.spyOn(redux, 'useSelector').mockReturnValue({
  loading: false,
  error: {},
});

// Mock custom hooks
// jest.spyOn(hooks, 'useRegisterAccount').mockReturnValue({
//   registerAccountLoading: false,
//   registerAccount: jest.fn(),
// });

jest.mock('../../../source/hooks', () => ({
  __esModule: true,
  useRegisterAccount: () => ({
    registerAccountLoading: false,
    registerAccount: jest.fn(),
  }),
  useResendCode: () => ({
    resendCodeLoading: false,
    resendCode: jest.fn(),
  }),
}))

jest.mock('../../../source/hooks/useTheme', () => ({
  __esModule: true,
  useTheme: jest.fn()
}));

jest.spyOn(hooks, 'useResendCode').mockReturnValue({
  resendCodeLoading: false,
  resendCode: jest.fn(),
});

describe('RegisterScreen - Step 2', () => {
  it('should render RegisterStep2 with prefilled state', () => {
    // Mock React.useState to force currentStep = 2 and custom state
    const useStateSpy = jest.spyOn(React, 'useState');

    // First call: currentStep
    useStateSpy.mockImplementationOnce(() => [2, jest.fn()]);

    // Second call: state
    useStateSpy.mockImplementationOnce(() => [
      {
        email: { value: 'test@example.com', error: '' },
        code: { value: '123456', error: '' },
        password: { value: 'Test@1234', error: '' },
      },
      jest.fn(),
    ]);

    const { getByTestId, getByPlaceholderText } = render(<RegisterScreen />);

    // Assertions
    expect(getByTestId('register-step-2')).toBeTruthy();
    expect(getByTestId('secure-code-field').props.value).toBe('123456');
    expect(getByTestId('email-field-step-2').props.value).toBe('test@example.com');
  });
});
