import React from 'react';
import {render, fireEvent} from '@testing-library/react-native';
import DebtCard from '../../../../source/components/pages/Debt/DebtCard';
import {Debt} from '../../../../source/hooks/index.type';

let mockNavigate: jest.Mock;
let mockShowToast: jest.Mock;

// ✅ Safe mock: define everything inside the factory with `mock` prefix
jest.mock('@react-navigation/native', () => {
  mockNavigate = jest.fn();
  return {
    useNavigation: () => ({
      navigate: mockNavigate,
    }),
  };
});

jest.mock('../../../../source/hooks', () => {
  mockShowToast = jest.fn();
  return {
    useTheme: () => ({
      Colors: {green: 'green'},
      Layout: {colCenter: {}},
      Fonts: {},
    }),
    useToast: () => ({
      showToast: mockShowToast,
    }),
  };
});

jest.mock('../../../../source/theme/variables', () => ({
  btnOpacity: 0.7,
}));

const mockDebt: Debt = {
  _id: 'abc123',
  name: 'Home Loan',
  interestRate: 9.25,
  dueDate: '2025-08-10T00:00:00.000Z',
  minimumPayment: 2500,
  status: 'pending',
  initialAmount: 5000,
  createdAt: '',
  updatedAt: '',
  user: '',
  timeOfDay: '',
  daysBefore: '',
  __v: 123,
};

describe('DebtCard Component', () => {
  beforeEach(() => {
    mockNavigate.mockClear();
    mockShowToast.mockClear();
  });

  it('renders debt name and payment status', () => {
    const {getByTestId} = render(<DebtCard item={mockDebt} />);
    expect(getByTestId('debt-name').props.children).toContain('Home Loan');
    expect(getByTestId('payment-status').props.children).toBe('Mark as Paid');
  });

  it('calls navigation when edit button is pressed', () => {
    const {getByTestId} = render(<DebtCard item={mockDebt} />);
    fireEvent.press(getByTestId('edit-button'));
    expect(mockNavigate).toHaveBeenCalledWith('AddDebt', {id: 'abc123'});
  });

  it('calls onMarkPaidPress when status is pending', () => {
    const onMarkPaidPress = jest.fn();
    const {getByTestId} = render(
      <DebtCard item={mockDebt} onMarkPaidPress={onMarkPaidPress} />
    );
    fireEvent.press(getByTestId('mark-as-paid-button'));
    expect(onMarkPaidPress).toHaveBeenCalled();
  });

});
