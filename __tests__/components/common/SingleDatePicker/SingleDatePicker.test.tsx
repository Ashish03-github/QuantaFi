import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import SingleDatePicker from '../../../../source/components/common/SingleDatePicker';
import moment from 'moment';
import { createMockStore } from '../../../__mocks__/mockStore';
import { Provider } from 'react-redux';
import { Button } from '../../../../source/components/common';

jest.mock('react-native-calendar-picker', () => {
  const React = require('react');
  const { View, Text, TouchableOpacity } = require('react-native');
  return ({ onDateChange, testID }: any) => (
    <TouchableOpacity
      testID="calendar-picker"
      onPress={() => onDateChange(new Date('2025-06-15'))}
    >
      <Text>Mock Calendar</Text>
    </TouchableOpacity>
  );
});

let hookDir = require('../../../../source/hooks');
jest.mock( hookDir, () => ({
  useTheme: () => ({
    Colors: {
      backgroundColor2: '#e0e0e0',
      primaryColor: '#6200ee',
      white: '#ffffff',
      grey: '#cccccc',
      lightGrey: '#999999',
    },
    Fonts: {
      font600: {},
      defaultFontSize: { fontSize: 14 },
      mediumFontSize: { fontSize: 16 },
    },
    Layout: {},
  }),
}));

const wrapper = (component:React.ReactNode) =>{
  const store = createMockStore();
  return render(
    <Provider store={store}>
        {component}
    </Provider>
  );
};


describe('SingleDatePicker Component', () => {
  const mockSetSelectedDate = jest.fn();
  const mockHandleSubmit = jest.fn();

  const defaultProps = {
    selectedDate: '2025-06-14',
    setSelectedDate: mockSetSelectedDate,
    allowBackwardRangeSelect: true,
    handleSubmit: mockHandleSubmit,
    type: 'start' as const,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders correctly with given props', () => {
    const { getByText, getByRole, getByTestId } = wrapper(
    <SingleDatePicker testID="single-date-picker" {...defaultProps} />);
    expect(getByTestId('single-date-picker')).toBeTruthy();
    expect(getByTestId('apply-button')).toBeTruthy();
  });

  it('calls setSelectedDate when a new date is selected', () => {
    const { getByTestId } = wrapper(<SingleDatePicker {...defaultProps} />);
    fireEvent.press(getByTestId('calendar-picker'));
    expect(mockSetSelectedDate).toHaveBeenCalledWith('2025-06-15');
  });

  it('calls handleSubmit with correct formatted date on Apply', () => {
    const { getByText } = wrapper(<SingleDatePicker {...defaultProps} />);
    fireEvent.press(getByText('Apply'));
    expect(mockHandleSubmit).toHaveBeenCalledWith('2025-06-14');
  });
});
