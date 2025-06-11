import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';
import { StartScreen } from '../../../source/screens';
import { Provider } from 'react-redux';
import { mockStore } from '../../__mocks__/mockStore';

describe('StartScreen', () => {
  it('renders correctly', () => {
    const { getByText, getByTestId } = render(
      <Provider store={mockStore}>
        <StartScreen />
      </Provider>
    );

    expect(getByTestId('heading')).toBeTruthy();
    expect(getByText("Manage your finance")).toBeTruthy()
    expect(getByText("Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud."))
  });

  it('navigates on button press', () => {
    const { getByTestId } = render(
      <Provider store={mockStore}>
        <StartScreen />
      </Provider>
    );

    fireEvent.press(getByTestId('start-button'));
  });
});
