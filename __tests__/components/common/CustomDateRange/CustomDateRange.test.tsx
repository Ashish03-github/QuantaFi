import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import CustomDateRange from '../../../../source/components/common/CustomDateRange';
import { Provider } from 'react-redux';
import { createMockStore } from '../../../__mocks__/mockStore';

let hookDir = require('../../../../source/hooks');
jest.mock( hookDir, () => ({
  useTheme: () => ({
    Colors: { white: '#ffffff' },
    Fonts: {
      extraSmallFontSize: { fontSize: 12 },
      font600: { fontWeight: '600' },
    },
    Layout: {
      justifyContentCenter: { justifyContent: 'center' },
      alignItemsCenter: { alignItems: 'center' },
    },
  }),
}));

jest.mock('../../../../source/components/common/Calendar', () => {
  const React = require('react');
  const { Button } = require('../../../../source/components/common');
  return (props: any) => (
    <>
      <Button
        label="Select Start"
        onPress={() =>
          props.onDateChange(new Date('2024-01-01'), 'START_DATE')
        }
      />
      <Button
        label="Select End"
        onPress={() =>
          props.onDateChange(new Date('2024-01-10'), 'END_DATE')
        }
      />
    </>
  );
});

const wrapper = (component: React.ReactNode) => {
  const store = createMockStore();
  return render(<Provider store={store}>{component}</Provider>);
};

describe('CustomDateRange Component', () => {
  it('renders correctly and disables Apply initially', () => {
    const { getByText } = wrapper(
      <CustomDateRange handleSubmit={jest.fn()} allowBackwardRangeSelect={false} />
    );

    const applyBtn = getByText('Apply');
    expect(applyBtn).toBeDisabled();
  });

  it('updates dates and enables Apply', () => {
    const { getByText } = wrapper(
      <CustomDateRange handleSubmit={jest.fn()} allowBackwardRangeSelect={true} />
    );

    fireEvent.press(getByText('Select Start'));
    fireEvent.press(getByText('Select End'));

    const applyBtn = getByText('Apply');
    expect(applyBtn).toBeEnabled();
  });

  it('calls handleSubmit with correct dates', () => {
    const mockSubmit = jest.fn();

    const { getByText } = wrapper(
      <CustomDateRange handleSubmit={mockSubmit} allowBackwardRangeSelect={true} />
    );

    fireEvent.press(getByText('Select Start'));
    fireEvent.press(getByText('Select End'));
    fireEvent.press(getByText('Apply'));

    expect(mockSubmit).toHaveBeenCalledWith({
      startDate: '2024-01-01',
      endDate: '2024-01-10',
    });
  });
});
