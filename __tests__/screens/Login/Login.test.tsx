import React from 'react';
import { fireEvent, render, RenderAPI } from '@testing-library/react-native';
import { Provider } from 'react-redux';
import { createMockStore } from '../../__mocks__/mockStore';
import { LoginScreen } from '../../../source/screens';
import { loginUser } from '../../../source/redux/reducers/login/index.action';

jest.mock('../../../source/redux/reducers/login/index.action', () => ({
  loginUser: jest.fn(() => ({ type: 'LOGIN_USER' })),
}));

describe('Login Screen Test', ()=>{
    // Line number 8 - 16 helps in render login screen before any thing and by this we only reder login screen once and now we can use it anywhere.
    let RenderLoginScreen: RenderAPI;
    let emailInput: any;
    let passwordInput: any;
    let loginButton: any;

    beforeEach(() => {
        const store = createMockStore();
        RenderLoginScreen = render(
            <Provider store={store}>
                <LoginScreen />
            </Provider>
        );
        let { getByTestId } = RenderLoginScreen;
        emailInput = getByTestId('email-field');
        passwordInput = getByTestId('password-field');
        loginButton = getByTestId('login-button');
    });

    it('Should render the logo and heading',()=>{
        const { getByTestId, getByText } = RenderLoginScreen;
        expect(getByTestId('screen-heading')).toBeTruthy();
        expect(getByText('Log into your account')).toBeTruthy();
    });

    it('Should render email and password input fields and login button.', () => {
        const { getByTestId } = RenderLoginScreen;
        // const emailInput = getByTestId("email-field");
        // const passwordInput = getByTestId("password-field");
        // const loginButton = getByTestId("login-button")

        expect(emailInput).toBeTruthy();
        expect(passwordInput).toBeTruthy();
        expect(loginButton).toBeTruthy();
    });

    it('Should update email and clear error on change',()=>{
        const { getByTestId, queryByText } = RenderLoginScreen;
        // Invalid email testing
        fireEvent.changeText(emailInput,'invalid-email');
        fireEvent.press(loginButton);
        expect(queryByText('Please enter valid email address')).toBeTruthy();

        // Remove email error when user start updating email.
        fireEvent.changeText(emailInput,'validemail@gmail');
        expect(queryByText('Please enter valid email address')).toBeNull();
    });

    it('Should update password and clear error on change', ()=>{
        const { queryByText } = RenderLoginScreen;

        // First, provide valid email to pass email validation
        fireEvent.changeText(emailInput, 'test@email.com');

        // Now, provide short/invalid password and press login
        fireEvent.changeText(passwordInput, '123456');
        fireEvent.press(loginButton);

        // Check for the validation error (match exactly or use regex if it's long)
        const errorText =
            'Password must be at least 8 characters long and must contain at least one numeric, special character, one lowercase letter and one uppercase letter.';
        expect(queryByText(errorText)).toBeTruthy();

        // Fix password and verify the error disappears
        fireEvent.changeText(passwordInput, 'Test@1234');
        expect(queryByText(errorText)).toBeNull();

    });

    it('Should show error when email is invalid and password is valid on login',()=>{
        const { queryByText, getByText } = RenderLoginScreen;

        fireEvent.changeText(emailInput,'invalid-email');
        fireEvent.changeText(passwordInput,'Test@1234');
        fireEvent.press(loginButton);

        let emailErr = 'Please enter valid email address';
        let passwordErr = 'Password must be at least 8 characters long and must contain at least one numeric, special character, one lowercase letter and one uppercase letter.';

        expect(queryByText(emailErr)).toBeTruthy();
        expect(queryByText(passwordErr)).toBeNull();
    });

    it('Should show error when password is invalid and email is valid on login',()=>{
        const { queryByText, getByText } = RenderLoginScreen;

        fireEvent.changeText(emailInput,'ashish@gmail.com');
        fireEvent.changeText(passwordInput,'123456');
        fireEvent.press(loginButton);

        let emailErr = 'Please enter valid email address';
        let passwordErr = 'Password must be at least 8 characters long and must contain at least one numeric, special character, one lowercase letter and one uppercase letter.';

        expect(queryByText(emailErr)).toBeNull();
        expect(queryByText(passwordErr)).toBeTruthy();
    });

    it('Should dispatch loginUser on valid credentials',()=>{

        fireEvent.changeText(emailInput,'test@example.com');
        fireEvent.changeText(passwordInput,'Test@1234');
        fireEvent.press(loginButton);

        expect(loginUser).toHaveBeenCalledTimes(1);
        expect(loginUser).toHaveBeenCalledWith(
            {
                email: 'test@example.com',
                password: 'Test@1234',
            },
            false
        );
    });

    it('Should show loader inside login button when loading is true', () => {
        // Create a store where loginReducer.loading is true
        const store = createMockStore({
            loginReducer: {
                loading: true,
            },
        });

        const { getByTestId } = render(
            <Provider store={store}>
                <LoginScreen />
            </Provider>
        );

        expect(getByTestId('login-loading-indicator')).toBeTruthy();
    });

    it('Should navigate to ForgotPassword screen',()=>{
        const { getByTestId } = RenderLoginScreen;
        fireEvent.press(getByTestId('forget-button'));
    });

    it('Should navigate to Register screen',()=>{
        const { getByTestId } = RenderLoginScreen;
        fireEvent.press(getByTestId('forget-button'));
    });
});
