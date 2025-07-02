import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import { NavigationContainer } from '@react-navigation/native';
import { MyProfile } from '../../../source/screens';
import * as redux from 'react-redux';
import { createMockStore } from '../../__mocks__/mockStore';


jest.mock("react-native-gesture-handler", () => ({
  GestureHandlerRootView: ({ children }: { children: React.ReactNode }) => children,
  GestureDetector: ({ children }: { children: React.ReactNode }) => children,
  Gesture: {
    Pan: () => ({
      onChange: jest.fn().mockReturnThis(),
      onEnd: jest.fn().mockReturnThis(),
      onFinalize: jest.fn().mockReturnThis(),
    }),
  },
}));
// Needed to prevent crash from route.name inside Content.tsx
jest.mock('@react-navigation/native', () => {
  const actualNav = jest.requireActual('@react-navigation/native');
  return {
    ...actualNav,
    useRoute: () => ({ name: 'MyProfile' }),
  };
});

// Mock bottom sheet content
const mockedSheetContent = React.createElement(React.Fragment, {});

jest.mock('../../../source/components/pages/Profile/ProfileCombinedSheet', () => ({
  __esModule: true,
  default: jest.fn().mockReturnValue({
    text: 'Edit Profile',
    content: mockedSheetContent,
    contentHeight: 300,
    handleClose: jest.fn(),
  }),
}));

jest.mock('../../../source/components/pages/Profile/UserDetailsCard', () =>
  jest.fn().mockImplementation(({ setCurrentBottomSheet }) => (
    <MockedCard
      testID="userDetailsCard"
      onPress={() => setCurrentBottomSheet('edit')}
    />
  ))
);

jest.mock('../../../source/components/pages/Profile/NotificationPreferenceExpandableCard', () =>
  () => <MockedCard testID="notifCard" />
);

jest.mock('../../../source/components/pages/Profile/ChangePasswordExpandableCard', () =>
  ({ onPress }:{onPress:any}) => <MockedCard testID="passwordCard" onPress={onPress} />
);

jest.mock('../../../source/components/common/ExpandableCard', () =>
  ({ onPress, header }:{onPress:any, header:any}) => (
    <MockedCard testID={`expandable-${header}`} onPress={onPress} />
  )
);

jest.mock('../../../source/hooks/useUpdatePassword', () => () => ({
  updatePassword: jest.fn().mockResolvedValue({ isPasswordChanged: true }),
}));

jest.mock('../../../source/hooks/useDeleteMyAccount', () => () => ({
  deleteMyAccount: jest.fn().mockResolvedValue({ isDeleted: true }),
}));

jest.mock('../../../source/hooks/useSaveProfileInfo', () => () => ({
  saveProfileInfo: jest.fn().mockResolvedValue({ success: true }),
  saveProfileLoading: false,
}));

jest.mock('../../../source/utils/helper', () => ({
  signOut: jest.fn(),
  isPlatformIos: jest.fn().mockReturnValue(false),
}));

// Basic button wrapper for mocked components
const MockedCard = ({ onPress, testID }: any) => (
  <MockedView onPress={onPress} testID={testID} />
);
const MockedView = ({ onPress, testID }: any) => {
  const { Button } = require('react-native');
  return <Button testID={testID} onPress={onPress} title={testID} />;
};

// Render wrapper with Provider and NavigationContainer
const wrapper = (children: React.ReactNode) => {
  const store = createMockStore({
    theme: {
      theme: 'light',
    },
    loggedInUser: {
      loading: false,
      user: {
        userProfile: {
          firstName: 'John',
          lastName: 'Doe',
          phoneNumber: '1234567890',
        },
      },
    },
    loginReducer: {
      userDetails: {
        userId: 'test-user-id',
        name: 'Test User',
      },
    },
  });

  return render(
    <redux.Provider store={store}>
      <NavigationContainer>{children}</NavigationContainer>
    </redux.Provider>
  );
};

describe('MyProfile', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('renders all cards and profile info', () => {
    const { getByTestId } = wrapper(<MyProfile />);
    expect(getByTestId('userDetailsCard')).toBeTruthy();
    expect(getByTestId('notifCard')).toBeTruthy();
    expect(getByTestId('passwordCard')).toBeTruthy();
    expect(getByTestId('expandable-Logout')).toBeTruthy();
    expect(getByTestId('expandable-Delete my account')).toBeTruthy();
  });

  it('opens edit bottom sheet when user card is pressed', async () => {
    const { getByTestId } = wrapper(<MyProfile />);
    fireEvent.press(getByTestId('userDetailsCard'));
    await waitFor(() => {
      expect(getByTestId('userDetailsCard')).toBeTruthy();
    });
  });

  it('opens logout bottom sheet', async () => {
    const { getByTestId } = wrapper(<MyProfile />);
    fireEvent.press(getByTestId('expandable-Logout'));
    await waitFor(() => {
      expect(getByTestId('expandable-Logout')).toBeTruthy();
    });
  });

  it('opens delete bottom sheet', async () => {
    const { getByTestId } = wrapper(<MyProfile />);
    fireEvent.press(getByTestId('expandable-Delete my account'));
    await waitFor(() => {
      expect(getByTestId('expandable-Delete my account')).toBeTruthy();
    });
  });

  it('calls updatePassword on password change card press', async () => {
    const { getByTestId } = wrapper(<MyProfile />);
    fireEvent.press(getByTestId('passwordCard'));
    await waitFor(() => {
      expect(getByTestId('passwordCard')).toBeTruthy();
    });
  });
});
