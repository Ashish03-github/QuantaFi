// __tests__/BottomSheet.test.tsx

import React from 'react';
import {render, fireEvent} from '@testing-library/react-native';
import { Text } from 'react-native';
import { createMockStore } from '../../../__mocks__/mockStore';
import { Provider } from 'react-redux';
import BottomSheet from '../../../../source/components/common/BottomSheet';


jest.mock('react-native-gesture-handler', () => {
  return {
    GestureDetector: ({ children }: { children: React.ReactNode }) => <>{children}</>,
    Gesture: {
      Pan: () => ({
        onChange: function () {
          return this;
        },
        onFinalize: function () {
          return this;
        },
      }),
    },
    Pressable: ({ onPress, children }: any) => (
      <div onClick={onPress}>{children}</div>
    ),
  };
});
// Mock Reanimated and Gesture Handler animations
jest.mock('react-native-reanimated', () =>
  require('react-native-reanimated/mock'),
);

let hookDir = require('../../../../source/hooks');
jest.mock(hookDir, () => ({
  useKeyboard: () => ({keyboardOpen: false, keyboardHeight: 0}),
  useTheme: () => ({
    Colors: {
      backgroundColorLight: 'rgba(0,0,0,0.5)',
      black: '#000',
      white: '#fff',
      lightGrey: '#ccc',
    },
    Fonts: {
      font600: {fontWeight: '600'},
      defaultFontSize: {fontSize: 16},
    },
    Layout: {
      alignItemsCenter: {alignItems: 'center'},
    },
  }),
}));

describe('BottomSheet', () => {

  it('should not render when open is false', () => {
    const store = createMockStore();
    const {queryByText} = render(
        <Provider store={store}>
          <BottomSheet open={false} title="Test Title" />
        </Provider>
    );
    expect(queryByText('Test Title')).toBeNull();
  });

  it('should render title when open is true', () => {
    const store = createMockStore();
    const { getByTestId } = render(
        <Provider store={store}>
          <BottomSheet open={true} title="Test Title" />
        </Provider>
    );
    expect(getByTestId('sheet-title')).toBeTruthy();
  });

  it('should call onClose when backdrop is pressed and keyboard is not open', () => {
    const onCloseMock = jest.fn();
    const store = createMockStore();
    const { getByTestId } = render(
        <Provider store={store}>
            <BottomSheet open={true} title="Test Title" onClose={onCloseMock} />
        </Provider>
    );

    // Fallback for AnimatedPressable → role="button"
    const pressable = getByTestId('closable-backdrop');
    fireEvent.press(pressable);

    expect(onCloseMock).toHaveBeenCalledTimes(1);
  });

  it('should render children inside bottom sheet', () => {
    const store = createMockStore();
    const {getByText} = render(
        <Provider store={store}>
            <BottomSheet open={true} title="Test Title">
                <Text>Child Content</Text>
            </BottomSheet>
        </Provider>
    );

    expect(getByText('Child Content')).toBeTruthy();
  });
});
