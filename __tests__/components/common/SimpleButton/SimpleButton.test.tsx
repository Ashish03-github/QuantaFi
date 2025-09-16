import React from 'react';
import {render, fireEvent} from '@testing-library/react-native';
import { SimpleButton } from '../../../../source/components/common';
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
describe('SimpleButton Component', () => {
  it('renders with label correctly', () => {
    const {getByText} = wrapper(<SimpleButton label="Submit" />);
    expect(getByText('Submit')).toBeTruthy();
  });

  it('calls onPress when pressed', () => {
    const mockFn = jest.fn();
    const {getByText} = wrapper(<SimpleButton label="Click Me" onPress={mockFn} />);
    fireEvent.press(getByText('Click Me'));
    expect(mockFn).toHaveBeenCalledTimes(1);
  });

  it('does not call onPress when disabled', () => {
    const mockFn = jest.fn();
    const {getByText} = wrapper(<SimpleButton label="Click Me" onPress={mockFn} disabled />);
    fireEvent.press(getByText('Click Me'));
    expect(mockFn).not.toHaveBeenCalled();
  });

  it('renders loading state with default text', () => {
    const {getByText, getByTestId} = wrapper(<SimpleButton label="Submit" loading />);
    expect(getByText('Please wait...')).toBeTruthy();
  });

  it('renders loading state with custom loadingText', () => {
    const {getByText} = wrapper(<SimpleButton label="Submit" loading loadingText="Loading..." />);
    expect(getByText('Loading...')).toBeTruthy();
  });

  it('has testID prop passed', () => {
    const {getByTestId} = wrapper(<SimpleButton label="Submit" testID="custom-button" />);
    expect(getByTestId('custom-button')).toBeTruthy();
  });
});
