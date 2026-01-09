import React from 'react';
import {render} from '@testing-library/react-native';
import { ContentLogin } from '../../../../source/components/common';
import {useNavigation, useFocusEffect} from '@react-navigation/native';
import {useSelector} from 'react-redux';
import {ImageBackground, Text} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';

// Mocks
jest.mock('@react-navigation/native', () => ({
  ...jest.requireActual('@react-navigation/native'),
  useNavigation: jest.fn(),
  useFocusEffect: jest.fn(cb => cb()),
}));

jest.mock('react-redux', () => ({
  useSelector: jest.fn(),
}));

jest.mock('react-native-linear-gradient', () => 'LinearGradient');
jest.mock('react-native-keyboard-aware-scroll-view', () => ({
  KeyboardAwareScrollView: ({children}: any) => children,
}));

describe('ContentLogin', () => {
  const mockNavigate = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    (useNavigation as jest.Mock).mockReturnValue({navigate: mockNavigate});
  });

  it('renders correctly with children', () => {
    (useSelector as unknown as jest.Mock).mockReturnValue({userDetails: {}});

    const {getByTestId, getByText} = render(
      <ContentLogin>
        <Text testID="content-login">Login Screen</Text>
      </ContentLogin>,
    );

    expect(getByTestId('content-login')).toBeTruthy();
    expect(getByText('Login Screen')).toBeTruthy();
  });

  it('navigates to Welcome screen for new or unverified user', () => {
    (useSelector as unknown as jest.Mock).mockReturnValue({
      userDetails: {
        success: true,
        newUser: true,
        emailVerified: false,
      },
    });

    render(<ContentLogin />);
    expect(mockNavigate).toHaveBeenCalledWith('SetupBudget');
  });

  it('navigates to Home screen for verified user', () => {
    (useSelector as unknown as jest.Mock).mockReturnValue({
      userDetails: {
        success: true,
        newUser: false,
        emailVerified: true,
      },
    });

    render(<ContentLogin />);
    expect(mockNavigate).toHaveBeenCalledWith('Home');
  });
});
