import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { Calendar } from '../../../../source/components/common';
import { Platform } from 'react-native';
import { createMockStore } from '../../../__mocks__/mockStore';
import { Provider } from 'react-redux';
import moment from 'moment';

// 👇 Always mock before component import
jest.mock('react-native-calendar-picker', () => {
  const React = require('react');
  const { View, Text, TouchableOpacity } = require('react-native');
  return (props: any) => (
    <View testID="calendar-component">
      <Text>Mocked Calendar</Text>
      <TouchableOpacity
        testID="select-date"
        onPress={() =>
          props.onDateChange(new Date('2025-06-20'), 'START_DATE')
        }>
        <Text>Select Date</Text>
      </TouchableOpacity>
    </View>
  );
});

// Mock useTheme

let hookDir = require('../../../../source/hooks');
jest.mock( hookDir , () => ({
  useTheme: () => ({
    Colors: {
      grey: '#999',
      primaryColor: '#1E90FF',
      backgroundColor2: '#F0F0F0',
      white: '#FFFFFF',
      lightGrey: '#D3D3D3',
    },
    Fonts: {
      font600: { fontFamily: 'Poppins-SemiBold' },
      defaultFontSize: { fontSize: 14 },
    },
    Layout: {},
  }),
}));


const reduxWrapper = (comonent:React.ReactNode) =>{
  const store = createMockStore();
  return render(
    <Provider store={store}>
        {comonent}
    </Provider>
  );
};

describe('Calendar Component', () => {
  const mockOnDateChange = jest.fn();

  const defaultProps = {
    onDateChange: mockOnDateChange,
    allowBackwardRangeSelect: true,
    allowRangeSelection: true,
    selectedStartDate: '2025-06-13',
    selectedEndDate: '2025-06-15',
    minDate: '2025-06-01',
    maxDate: '2025-06-30',
  };

  beforeEach(() => {
    mockOnDateChange.mockClear();
  });

  it('renders correctly with default props', () => {
    const { getByTestId } = reduxWrapper(<Calendar {...defaultProps} />);
    expect(getByTestId('calendar-component')).toBeTruthy();
  });

  it('calls onDateChange with formatted date and type when date is selected (Android)', () => {
    Platform.OS = 'android';
    const { getByTestId } = reduxWrapper(<Calendar {...defaultProps} />);
    fireEvent.press(getByTestId('select-date'));

    expect(mockOnDateChange).toHaveBeenCalledWith(
      new Date('2025-06-20'),
      'START_DATE',
    );
  });

  it('calls onDateChange with formatted date and type when date is selected (iOS)', () => {
    Platform.OS = 'ios';
    const { getByTestId } = reduxWrapper(<Calendar {...defaultProps} />);
    fireEvent.press(getByTestId('select-date'));

    const calledDate = mockOnDateChange.mock.calls[0][0];
    expect(moment(calledDate).format('YYYY-MM-DD')).toBe('2025-06-20');
    expect(mockOnDateChange.mock.calls[0][1]).toBe('START_DATE');
  });

  it('handles null dates gracefully', () => {
    const { getByTestId } = reduxWrapper(
      <Calendar
        {...defaultProps}
        selectedStartDate={null}
        selectedEndDate={null}
        minDate={null}
        maxDate={null}
      />
    );
    expect(getByTestId('calendar-component')).toBeTruthy();
  });
});
