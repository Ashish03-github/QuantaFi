// __tests__/components/IncDecInputBox.test.tsx
import React from 'react';
import {render, fireEvent} from '@testing-library/react-native';
import { IncDecInputBox } from '../../../../source/components/common';
import { createMockStore } from '../../../__mocks__/mockStore';
import { Provider } from 'react-redux';

const wrapper = (component:React.ReactNode) =>{
  const store = createMockStore();
  return render(
    <Provider store={store}>
        {component}
    </Provider>
  );
};

describe('IncDecInputBox', () => {
  const mockOnIncrement = jest.fn();
  const mockOnDecrement = jest.fn();

  it('renders correctly with default props', () => {
    const {getByPlaceholderText, getByText} = wrapper(
      <IncDecInputBox
        value="100"
        placeholder="Enter amount"
        onIncrement={mockOnIncrement}
        onDecrement={mockOnDecrement}
      />,
    );

    // Check if TextInput is rendered
    const input = getByPlaceholderText('Enter amount');
    expect(input.props.value).toBe('100');

    // Check if "$" symbol is rendered
    expect(getByText('$')).toBeTruthy();
  });

  it('calls onIncrement when plus button is pressed', () => {
    const {getByTestId} = wrapper(
      <IncDecInputBox
        onIncrement={mockOnIncrement}
        onDecrement={mockOnDecrement}
      />,
    );

    const button = getByTestId('inc-btn');
    fireEvent.press(button);
    expect(mockOnIncrement).toHaveBeenCalledTimes(1);
  });

  it('calls onDecrement when minus button is pressed', () => {
    const {getByTestId} = wrapper(
      <IncDecInputBox
        onIncrement={mockOnIncrement}
        onDecrement={mockOnDecrement}
      />,
    );

    const button = getByTestId('dec-btn');
    fireEvent.press(button);
    expect(mockOnDecrement).toHaveBeenCalledTimes(1);
  });
});
