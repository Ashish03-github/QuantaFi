import React from 'react';
import { render } from '@testing-library/react-native';
import PaymentSchedule from '../../../../source/components/pages/Debt/PaymentSchedule';
import { useGetActiveDebt, useGetPaymentSchedule } from '../../../../source/hooks';

// Mock hooks
jest.mock('../../../../source/hooks');

// Mock scale utility
jest.mock('../../../../source/theme/scale', () => ({
  scale: (val: number) => val,
}));

// Mock styles
jest.mock('../../../../source/components/pages/Debt/useDebtStyle', () => () => ({
  styles: {
    monthlyHeadingText: { fontSize: 16 },
    headingContainer: { flexDirection: 'row' },
    monthHeadingContainer: {},
    tableHeadingText: {},
    principleAndInterestContainer: {},
    principleContainer: {},
    noPaymentScheduleContainer: {},
    noPaymentScheduleText: {},
  },
}));

// Mock PaymentScheduleItem
jest.mock('../../../../source/components/pages/Debt/PaymentScheduleItem', () => {
  const React = require('react');
  const { Text } = require('react-native');
  return ({ item }: any) => <Text testID="payment-schedule-item">{item.month}</Text>;
});

// Mock CustomizableSkeleton
jest.mock('../../../../source/components/common/CustomizableSkeleton', () => {
  const React = require('react');
  const { Text } = require('react-native');
  return {
    __esModule: true,
    default: () => <Text testID="skeleton-loader">Loading...</Text>,
  };
});

describe('PaymentSchedule Component', () => {
  const mockGetActiveDebts = jest.fn();

  it('renders loading skeleton when loading is true', () => {
    (useGetActiveDebt as jest.Mock).mockReturnValue({
      activeDebt: [],
      getActiveDebts: mockGetActiveDebts,
    });

    (useGetPaymentSchedule as jest.Mock).mockReturnValue({
      schedules: [],
    });

    const { getByTestId } = render(<PaymentSchedule loading={true} />);
    expect(getByTestId('skeleton-loader')).toBeTruthy();
  });

  it('renders schedule table and items when data is present', () => {
    (useGetActiveDebt as jest.Mock).mockReturnValue({
      activeDebt: [{ _id: '1' }],
      getActiveDebts: mockGetActiveDebts,
    });

    (useGetPaymentSchedule as jest.Mock).mockReturnValue({
      schedules: [{ month: 'June' }, { month: 'July' }],
    });

    const { getByText, getAllByTestId } = render(<PaymentSchedule loading={false} />);

    expect(getByText('Monthly Payment Schedule')).toBeTruthy();
    expect(getByText('Month')).toBeTruthy();
    expect(getByText('Principal')).toBeTruthy();
    expect(getByText('Interest')).toBeTruthy();
    expect(getAllByTestId('payment-schedule-item')).toHaveLength(2);
  });

  it('returns null when schedules or activeDebt are empty', () => {
    (useGetActiveDebt as jest.Mock).mockReturnValue({
      activeDebt: [],
      getActiveDebts: mockGetActiveDebts,
    });

    (useGetPaymentSchedule as jest.Mock).mockReturnValue({
      schedules: [],
    });

    const { toJSON } = render(<PaymentSchedule loading={false} />);
    expect(toJSON()).toBeNull();
  });

  it('calls getActiveDebts when loading changes', () => {
    (useGetActiveDebt as jest.Mock).mockReturnValue({
      activeDebt: [],
      getActiveDebts: mockGetActiveDebts,
    });

    (useGetPaymentSchedule as jest.Mock).mockReturnValue({
      schedules: [],
    });

    render(<PaymentSchedule loading={false} />);
    expect(mockGetActiveDebts).toHaveBeenCalled();
  });
});
