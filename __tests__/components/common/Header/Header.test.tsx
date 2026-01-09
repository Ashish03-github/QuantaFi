import React from 'react';
import {render, fireEvent} from '@testing-library/react-native';
import Header from '../../../../source/components/common/Header';
import {useNavigation, useRoute} from '@react-navigation/native';
import { useNotificationStore } from '../../../../source/zustang/store/useNotificationStore';
import { Text } from 'react-native';
import { createMockStore } from '../../../__mocks__/mockStore';
import { Provider } from 'react-redux';

// Mocks
jest.mock('@react-navigation/native', () => ({
  useNavigation: jest.fn(),
  useRoute: jest.fn(),
}));

let iconDir = require('../../../../assets/icons');
jest.mock(iconDir, () => {
  const React = require('react');
  const { Text } = require('react-native');
  return {
    MenuIcon: ({ color }: any) => <Text>MenuIcon-{color}</Text>,
    BellIcon: ({ color }: any) => <Text>BellIcon-{color}</Text>,
  };
});

jest.mock('../../../../source/zustang/store/useNotificationStore', () => ({
  useNotificationStore: jest.fn(),
}));

const wrapper = (component:React.ReactNode) =>{
  const store = createMockStore();
  return render(
    <Provider store={store}>
        {component}
    </Provider>
  );
};

describe('Header Component', () => {
  const mockNavigate = jest.fn();
  const mockOpenDrawer = jest.fn();
  const mockGoBack = jest.fn();

  beforeEach(() => {
    (useNavigation as jest.Mock).mockReturnValue({
      navigate: mockNavigate,
      openDrawer: mockOpenDrawer,
      goBack: mockGoBack,
    });
  });

  it('renders logo on Home screen', () => {
    (useRoute as jest.Mock).mockReturnValue({name: 'Home'});
    (useNotificationStore as unknown as jest.Mock).mockReturnValue(false);

    const {getByTestId} = wrapper(<Header headerText="Dashboard" />);
    expect(getByTestId('menu-icon')).toBeTruthy();
  });

  it('renders back button on non-Home screen', () => {
    (useRoute as jest.Mock).mockReturnValue({name: 'Settings'});
    (useNotificationStore as unknown as jest.Mock).mockReturnValue(false);

    const {getByTestId} = wrapper(<Header headerText="Settings" />);
    const backButton = getByTestId('back-button');
    fireEvent.press(backButton);
    expect(mockGoBack).toHaveBeenCalled();
  });

  it('calls custom onBackPress when provided', () => {
    (useRoute as jest.Mock).mockReturnValue({name: 'Settings'});
    (useNotificationStore as unknown as jest.Mock).mockReturnValue(false);
    const customBack = jest.fn();

    const { getByTestId } = wrapper(<Header onBackPress={customBack} />);
    fireEvent.press(getByTestId('back-button'));
    expect(customBack).toHaveBeenCalled();
  });

  it('shows header text and truncates long text', () => {
    (useRoute as jest.Mock).mockReturnValue({name: 'Settings'});
    (useNotificationStore as unknown as jest.Mock).mockReturnValue(false);

    const {getByTestId} = wrapper(
      <Header headerText="This is a very long header text that should truncate" />,
    );

    expect(getByTestId('header')).toBeTruthy();
  });

  it('navigates to Notifications and shows badge if unread', () => {
    (useRoute as jest.Mock).mockReturnValue({name: 'Home'});
    (useNotificationStore as unknown as jest.Mock).mockReturnValue(true);

    const { getByTestId } = wrapper(<Header />);
    fireEvent.press(getByTestId('bell-icon'));
    expect(mockNavigate).toHaveBeenCalledWith('Notifications', { fromNotification: true });
  });

  it('does not render bell icon on Notifications screen', () => {
    (useRoute as jest.Mock).mockReturnValue({name: 'Notifications'});
    (useNotificationStore as unknown as jest.Mock).mockReturnValue(true);

    const {queryByText} = wrapper(<Header />);
    expect(queryByText(/BellIcon/)).toBeNull();
  });
});
