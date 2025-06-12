import React, { act } from "react";
import { createMockStore } from "../../__mocks__/mockStore";
import { fireEvent, render, RenderAPI, waitFor } from "@testing-library/react-native";
import { Provider } from "react-redux";
import { RegisterScreen } from "../../../source/screens";
import { apiCall } from "../../__mocks__/mockApiCall";
import { RegisterStep2 } from "../../../source/components/pages/PreAuth";

const mockRegisterAccount = jest.fn();
const mockShowToast = jest.fn();
const mockNavigate = jest.fn();

jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({
    navigate: mockNavigate,
  }),
  useFocusEffect: (cb: any) => cb(),
}));

jest.mock('../../../source/hooks/useRegisterAccount', () => ({
  __esModule: true,
  default: () => ({
    registerAccountLoading: false,
    registerAccount: mockRegisterAccount,
  }),
}));

jest.mock('../../../source/hooks/useToast', () => ({
  __esModule: true,
  default: () => ({
    showToast: mockShowToast,
  }),
}));

describe("Register Screen",()=>{

    let RenderRegisterScreen:RenderAPI;
    let emailInput:any;
    let passwordInput:any;
    let registerButton:any;
    let secureCodeInput:any;
    let emailFieldStep2: any;
    let registerButtonStep2:any;
    let resendButton:any;
    beforeEach(()=>{
        const store = createMockStore()
        RenderRegisterScreen = render(
            <Provider store={store}>
                <RegisterScreen/>
            </Provider>
        )

        const { getByTestId } = RenderRegisterScreen;
        emailInput = getByTestId("email-field")
        passwordInput = getByTestId("password-field")
        registerButton = getByTestId('register-button')
    })

    it("Should render step 1 UI initially",()=>{
        const { getByTestId } = RenderRegisterScreen
        let registerSetp1 = getByTestId("register-step-1")
        expect(registerSetp1).toBeTruthy()
    });

    it("Should show email validation error on invalid email during registration", ()=>{
        const { queryByText  } = RenderRegisterScreen

        // typing email and pressing register button
        fireEvent.changeText(emailInput,"invalid-email")
        fireEvent.press(registerButton)

        // error shown to the screen due to invalid email
        let emailErr = "Please enter valid email address"
        expect(queryByText(emailErr)).toBeTruthy()

        // updating email will remove error instance
        fireEvent.changeText(emailInput,"valid@gmail.com")
        expect(queryByText(emailErr)).toBeNull()
    });

    it("Should show password validation error on invalid password during registration",()=>{
        const { queryByText,getByText  } = RenderRegisterScreen

        fireEvent.changeText(emailInput, "test@email.com");

        // typing password and pressing register button
        fireEvent.changeText(passwordInput,"123456")
        fireEvent.press(registerButton)

        // error shown to the screen due to invalid password
        let passErr = "Password must be at least 8 characters long and must contain at least one numeric, special character, one lowercase letter and one uppercase letter."
        expect(queryByText(passErr)).toBeTruthy()

        // updating password will remove error instance
        fireEvent.changeText(passwordInput,"Test@1234")
        expect(queryByText(passErr)).toBeNull()
    });


    // Register step 2 
    it("Should proceed to step 2 on successful registerAccount response", async ()=>{
        const { queryByTestId, getByTestId } = RenderRegisterScreen;

        // Mock the API to return success with OTP
        mockRegisterAccount.mockResolvedValueOnce({
            success: true,
            message: "Registered successfully",
            otp: "123456",
        });

        fireEvent.changeText(emailInput, "test@email.com");
        fireEvent.changeText(passwordInput, "Test@1234");
        fireEvent.press(registerButton);

        await waitFor(() => {
            expect(queryByTestId("register-step-2")).toBeTruthy();
        });
        
    });

    // Important because we are updating state from our test code.
    it("Should show secure code validation error on invalid code during verify",()=>{

        const useStateSpy = jest.spyOn(React, 'useState');
        useStateSpy
            .mockImplementationOnce(() => [2, jest.fn()]) // cuurentStep = 2
            .mockImplementationOnce(() => [
            {
                email: { value: 'test@email.com', error: '' },
                code: { value: '123', error: 'Please enter valid secure code' },
                password: { value: 'Test@1234', error: '' },
            },
            jest.fn(),
            ]);
        const store = createMockStore();
        const { getByTestId, queryByText } = render(
            <Provider store={store}>
                <RegisterScreen />
            </Provider>
        );
        secureCodeInput = getByTestId("email-field-step-2")
        registerButtonStep2 = getByTestId("register-button-step-2")
        fireEvent.press(registerButtonStep2);

        expect(queryByText("Please enter valid secure code")).toBeTruthy();

    });

})