import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';
import { StartScreen } from '../../../source/screens';
import { Provider } from 'react-redux';
import { createMockStore } from '../../__mocks__/mockStore';

// Mock navigation to check navigation behavior
const mockNavigate = jest.fn();
jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({
    navigate: mockNavigate,
  }),
  useFocusEffect: (callback:any) => callback(),
}));

describe('StartScreen Tests', () => {
  it('renders the StartScreen without crashing', () => {
    const store = createMockStore()
    const { getByTestId } = render(
      <Provider store={store}>
        <StartScreen />
      </Provider>
    );

    expect(getByTestId('heading')).toBeTruthy();
  });

  it('displays heading and descriptive texts correctly', () => {
    const store = createMockStore()
    const { getByText, getByTestId } = render(
      <Provider store={store}>
        <StartScreen />
      </Provider>
    );

    expect(getByTestId('heading')).toBeTruthy();
    expect(getByText('Manage your finance')).toBeTruthy();
    expect(
      getByText(
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud.'
      )
    ).toBeTruthy();
  });

  it('navigates to next screen on button press', () => {
    const store = createMockStore()
    const { getByTestId } = render(
      <Provider store={store}>
        <StartScreen />
      </Provider>
    );

    const button = getByTestId('start-button');
    fireEvent.press(button);

    expect(mockNavigate).toHaveBeenCalled();
  });
});
