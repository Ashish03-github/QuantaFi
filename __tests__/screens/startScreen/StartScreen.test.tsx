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
    const store = createMockStore();
    const { getByTestId } = render(
      <Provider store={store}>
        <StartScreen />
      </Provider>
    );

    expect(getByTestId('heading')).toBeTruthy();
  });

  it('displays heading and descriptive texts correctly', () => {
    const store = createMockStore();
    const { getByText, getByTestId } = render(
      <Provider store={store}>
        <StartScreen />
      </Provider>
    );

    expect(getByTestId('body-text').props.children).toEqual(
      'Build your wealth, one budget and debt payment at a time. Your road to financial freedom starts here.'
    );
  });

  it('navigates to next screen on button press', () => {
    const store = createMockStore();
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
