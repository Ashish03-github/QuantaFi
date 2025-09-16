// __tests__/Content.test.tsx
import React from 'react';
import { render } from '@testing-library/react-native';
import { Content } from '../../../../source/components/common';
import { Provider } from 'react-redux';
import configureStore from 'redux-mock-store';
import { Text } from 'react-native';
import BottomSheet from '../../../../source/components/common/BottomSheet';

jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({ navigate: jest.fn() }),
  useRoute: () => ({ name: 'Home' }),
  useFocusEffect: jest.fn(cb => cb()),
}));

jest.mock('react-native-linear-gradient', () => {
  const React = require('react');
  const { View } = require('react-native');
  const MockLinearGradient = (props: any) => {
    return <View {...props} />;
  };
  return MockLinearGradient;
});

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

let bottomSheetDir = require('../../../../source/components/common/BottomSheet');
jest.mock(bottomSheetDir, () => ({
  __esModule: true,
  default: () => <></>,
}));

const mockStore = configureStore([]);
const mockedState = {
  theme: {
    theme: 'light',
  },
  loginReducer: {
    userDetails: { accessToken: '123', emailVerified: false },
  },
  loggedInUser: {
    loading: false,
    user: { userProfile: {} },
  },
};
const wrapper = (content: JSX.Element, state = mockedState) =>
  render(<Provider store={mockStore(state)}>{content}</Provider>);

describe('Content component', () => {
  it('renders Header and children', () => {
    const { getByText } = wrapper(
      <Content headerText="Test Header">
        <>{<Text>Child Content</Text>}</>
      </Content>,
    );

    expect(getByText('Test Header')).toBeTruthy();
    expect(getByText('Child Content')).toBeTruthy();
  });

  it('shows VerifyEmail BottomSheet when email is not verified', () => {
    const { getByText } = wrapper(<Content />);
    expect(getByText('Verfiy your email')).toBeTruthy();
  });

  it('shows SavePersonalInfo BottomSheet when profile details are empty', () => {
    const incompleteProfileState = {
      ...mockedState,
      loginReducer: { userDetails: { accessToken: '123', emailVerified: true } },
      loggedInUser: {
        loading: false,
        user: { userProfile: {} },
      },
    };

    const { getByText } = wrapper(<Content />, incompleteProfileState);
    expect(getByText('Save your profile details')).toBeTruthy();
  });

  it('shows BottomTab when route is in bottomTabs and no bottomButtonLabel is passed', () => {
    const { getByTestId } = wrapper(<Content />);
    expect(getByTestId('bottom-tab')).toBeTruthy();
  });

  it('shows custom bottom sheet if showBottomSheet and title are provided', () => {
    const { getByTestId } = wrapper(
      <Content
        testID="content"
        showBottomSheet
        bottomSheetTitle="Custom Sheet"
        bottomSheetContent={<Text>Custom Content</Text>}
      />,
    );
    expect(getByTestId('content')).toBeTruthy();
    expect(getByTestId('render-content')).toBeTruthy();
  });
});
