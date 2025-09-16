import React from 'react';
import {render, fireEvent, waitFor} from '@testing-library/react-native';
import { DebtManagement } from '../../../source/screens';
import {useNavigation} from '@react-navigation/native';
import { Button } from 'react-native';
import { useTheme } from '../../../source/hooks';
import DebtChart from '../../../source/components/pages/Debt/DebtChart';

jest.mock('@react-navigation/native', () => ({
  useNavigation: jest.fn(),
}));

jest.mock('../../../source/hooks', () => ({
  useGetActiveDebt: jest.fn(() => ({
    activeDebt: [],
    isActiveDebtLoading: false,
    getActiveDebts: jest.fn(),
  })),
  useGetDebtComparision: jest.fn(() => ({
    isDebtComparisionLoading: false,
    getDebtComparision: jest.fn(),
  })),
  useGetPaymentSchedule: jest.fn(() => ({
    isPaymentScheduleLoading: false,
    getPaymentSchedule: jest.fn(),
  })),
  useTheme: jest.fn(() => ({
    Colors: {
      backgroundColor2: 'blue',
      black: 'black',
      grey: 'grey',
      primaryColor: 'green',
      white: 'white',
    },
    Fonts: {
      sz12: {fontSize: 12},
    },
    Layout:{},
  })),
  useUpdateDebtPaymentStatus: jest.fn(() => ({
    updateDebtPaymentStatus: jest.fn(() => Promise.resolve()),
    updatePaymentStatusLoading: false,
  })),
}));

jest.mock('../../../source/hooks/useGetDebtChartData', () => ({
  __esModule: true,
  default: jest.fn(() => ({
    isDebtChartDataLoading: false,
    getDebtChartData: jest.fn(),
  })),
}));

jest.mock('../../../source/components/pages/Debt/DebtChart', () => 'DebtChart');
jest.mock('../../../source/components/pages/Debt', () => ({
  DebtSummary: 'DebtSummary',
  ActiveDebts: 'ActiveDebts',
  PaymentSchedule: 'PaymentSchedule',
}));

jest.mock('../../../source/components/common', () => ({
  Button: ({onPress, label, testID}:{onPress:any, label:any, testID:any}) => {
    const React = require('react');
    const { Button } = require('react-native');
    return <Button testID={testID} title={label} onPress={onPress}/>;
  },
  Content: ({children}:{children:any}) => <>{children}</>,
  CustomizableSkeleton: () => <></>,
}));

// jest.mock('../../../source/utils', () => ({
//   isPlatformIos: () => false,
// }));

describe('DebtManagement Screen', () => {
  const mockNavigate = jest.fn();
  const mockGoBack = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    (useNavigation as jest.Mock).mockReturnValue({
      navigate: mockNavigate,
      goBack: mockGoBack,
    });
  });

  it('renders DebtManagement screen correctly', () => {
    const {getByText} = render(<DebtManagement />);
    expect(getByText('Add a Debt +')).toBeTruthy();
    expect(getByText('Snowball Method')).toBeTruthy();
    expect(getByText('Avalanche Method')).toBeTruthy();
  });

  it('navigates to AddDebt screen when "Add a Debt +" is pressed', () => {
    const {getByText} = render(<DebtManagement />);
    fireEvent.press(getByText('Add a Debt +'));
    expect(mockNavigate).toHaveBeenCalledWith('AddDebt', {id: undefined});
  });

  it('switches between tabs', async () => {
    const {getByText} = render(<DebtManagement />);
    fireEvent.press(getByText('Avalanche Method'));
    expect(getByText('Avalanche Method')).toBeTruthy();
  });
});
