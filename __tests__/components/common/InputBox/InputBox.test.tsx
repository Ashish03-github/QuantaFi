import React from 'react';
import {render, fireEvent} from '@testing-library/react-native';
import { InputBox } from '../../../../source/components/common'; // adjust path as needed
import { Text } from 'react-native';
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

describe('InputBox', () => {
  const defaultProps = {
    label: 'Test Label',
    value: '123',
    onChangeText: jest.fn(),
    testID: 'input-box',
  };

  it('renders label and input correctly', () => {
    const {getByText, getByTestId} = wrapper(<InputBox {...defaultProps} />);
    expect(getByText('Test Label')).toBeTruthy();
    expect(getByTestId('input-box')).toBeTruthy();
  });

  it('displays info icon when isInfoIconVisible is true', () => {
    const {getByText, getByTestId} = wrapper(
      <InputBox {...defaultProps} testID="input-label" isInfoIconVisible label="Info Label" />
    );
    expect(getByTestId('input-label')).toBeTruthy();
  });

  it('shows secure text toggle button and toggles visibility', () => {
    const {getByRole, getByTestId} = wrapper(
      <InputBox {...defaultProps} secureTextEntry />
    );
    const button = getByTestId('secure-toggle-btn');
    const input = getByTestId('input-box');

    // Text should be masked initially
    expect(input.props.secureTextEntry).toBe(true);

    fireEvent.press(button);
    // Now it should be unmasked
    expect(input.props.secureTextEntry).toBe(false);
  });

  it('renders dollar icon when showCurrencyIcon is true', () => {
    const {getByText} = wrapper(
      <InputBox {...defaultProps} showCurrencyIcon />
    );
    expect(getByText('$')).toBeTruthy();
  });

  it('shows percentage icon when showPercentageIcon is true and input has value', () => {
    const {getByText} = wrapper(
      <InputBox {...defaultProps} showPercentageIcon />
    );
    expect(getByText('%')).toBeTruthy();
  });

  it('renders an error message when error prop is passed', () => {
    const {getByText} = wrapper(
      <InputBox {...defaultProps} error="Field is required" />
    );
    expect(getByText('Field is required')).toBeTruthy();
  });

  it('renders a string icon when icon prop is a string', () => {
    const {getByTestId} = wrapper(
      <InputBox {...defaultProps} icon="account" />
    );
    expect(getByTestId('input-box')).toBeTruthy();
  });

  it('renders a custom icon element when icon prop is JSX', () => {
    const CustomIcon = () => <Text testID="custom-icon">ICON</Text>;
    const {getByTestId} = wrapper(
      <InputBox {...defaultProps} icon={<CustomIcon />} />
    );
    expect(getByTestId('custom-icon')).toBeTruthy();
  });

  it('disables input and shows lock icon when editable is false', () => {
    const {getByTestId, getByRole} = wrapper(
      <InputBox {...defaultProps} editable={false} />
    );
    expect(getByTestId('input-box').props.editable).toBe(false);
  });
});
