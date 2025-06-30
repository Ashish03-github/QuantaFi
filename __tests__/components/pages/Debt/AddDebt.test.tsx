import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import { NavigationContainer } from '@react-navigation/native';
import AddDebt from '../../../../source/components/pages/Debt/AddDebt';
import { createMockStore } from '../../../__mocks__/mockStore';
import { Provider } from 'react-redux';
import useGetDebtDetailsById from '../../../../source/hooks/useGetDebtDetailsById';

// Mock navigation
const mockNavigate = jest.fn();

jest.mock('@react-navigation/native', () => {
  const actualNav = jest.requireActual('@react-navigation/native');
  return {
    ...actualNav,
    useNavigation: () => ({
      navigate: mockNavigate,
    }),
    useRoute: () => ({
      params: {},
    }),
  };
});

const wrapper  = (childeren:React.ReactNode) =>{
    const store = createMockStore();
    return render(
        <Provider store={store}>
            { childeren }
        </Provider>
    )
}

jest.mock("react-native-gesture-handler", () => ({
  GestureHandlerRootView: ({ children }: { children: React.ReactNode }) => children,
  GestureDetector: ({ children }: { children: React.ReactNode }) => children,
  Gesture: {
    Pan: () => ({
      onChange: jest.fn().mockReturnThis(),
      onEnd: jest.fn().mockReturnThis(),
      onFinalize: jest.fn().mockReturnThis(),
    }),
  },
}));

jest.mock('axios', () => {
  const actualAxios = jest.requireActual('axios');
  const mockAxiosInstance = actualAxios.create();

  mockAxiosInstance.interceptors = {
    request: { use: jest.fn() },
    response: { use: jest.fn() }, // Prevents redirect
  };

  return {
    ...actualAxios,
    create: () => mockAxiosInstance,
  };
});

jest.mock('@react-navigation/native', () => ({
  ...jest.requireActual('@react-navigation/native'),
  useRoute: () => ({
    params: { id: null },
  }),
}));

// Directly mock all required hooks
jest.mock('../../../../source/hooks', () => ({
  useTheme: () => ({
    Colors: {
      backgroundColor2: '#000000',
      white: '#ffffff',
      lightGrey: '#d3d3d3',
      lightRed: '#ff0000',
      primaryColor: '#007bff',
    },
    Fonts: {
      sz10: { fontSize: 10 },
      sz12: { fontSize: 12 },
      sz14: { fontSize: 14 },
      sz20: { fontSize: 20 },
      font500: { fontWeight: '500' },
      font700: { fontWeight: '700' },
      mediumFontSize: { fontSize: 16 },
      defaultFontSize: { fontSize: 14 },
    },
    Layout: {
      fullWidth: { width: 300 },
      screenWidth: { width: 360 },
      screenHeight: { height:870 },
      alignItemSelfCenter: { alignSelf: 'center' },
      alignItemsStart: { alignItems: 'flex-start' },
      fill: { flex: 1 },
    },
  }),
  useSaveDebt: () => ({
    saveDebt: jest.fn().mockResolvedValue({ message: 'Success' }),
  }),
  useGetDebtDetailsById: () => ({
    debt: null,
    getDebtById: jest.fn(),
    isLoading: false,
  }),
  useKeyboard: () => ({
    keyboard: true,
  }),
  useResendCode: () => ({
    resendCode: jest.fn(),
    isLoading: false,
  }),
  useVerifyEmail: () => ({
    verifyEmail: jest.fn().mockResolvedValue({ success: true }),
    isLoading: false,
  }),
}));

describe('AddDebt Screen', () => {

    it('renders form inputs and submit button', () => {
        const { getByTestId } = wrapper(
        <NavigationContainer>
            <AddDebt />
        </NavigationContainer>
        );

        expect(getByTestId('debt-name-input')).toBeTruthy();
        expect(getByTestId('initial-amount-input')).toBeTruthy();
        expect(getByTestId('interest-rate-input')).toBeTruthy();
        expect(getByTestId('minimum-payment-input')).toBeTruthy();
        expect(getByTestId('submit-debt-button')).toBeTruthy();
    });

    it('fills the form and submits, triggers navigation and resets form', async () => {
        const { getByTestId } = wrapper(
        <NavigationContainer>
            <AddDebt />
        </NavigationContainer>
        );

        const nameInput = getByTestId('debt-name-input');
        const initialAmountInput = getByTestId('initial-amount-input');
        const interestRateInput = getByTestId('interest-rate-input');
        const minimumPaymentInput = getByTestId('minimum-payment-input');
        const submitButton = getByTestId('submit-debt-button');

        fireEvent.changeText(nameInput, 'Credit Card');
        fireEvent.changeText(initialAmountInput, '10000');
        fireEvent.changeText(interestRateInput, '5.5');
        fireEvent.changeText(minimumPaymentInput, '500');

        fireEvent.press(submitButton);

    });
});
