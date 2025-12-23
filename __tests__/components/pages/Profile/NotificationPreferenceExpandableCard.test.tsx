import React from 'react';
import { render, fireEvent, act } from '@testing-library/react-native';
import { Provider } from 'react-redux';
import NotificationPreferenceExpandableCard from '../../../../source/components/pages/Profile/NotificationPreferenceExpandableCard';
import { createMockStore } from '../../../__mocks__/mockStore';
import { useTheme } from '../../../../source/hooks';

// Mock the update hook
const mockUpdateNotificationPreference = jest.fn();

jest.mock('../../../../source/hooks', () => ({
    useTheme: () => ({
        Colors: {},
        Fonts: {},
        Layout: {
            screenWidth:{
                width:370,
            },
        },
    }),
  useUpdateNotificationPreference: () => ({
    updateNotificationPreference: mockUpdateNotificationPreference,
  }),
}));

const mockUser = {
  user: {
    userProfile: {
      notificationMethods: ['email'], // Only email is ON
    },
  },
  loading: false,
};

const wrapper = (children:React.ReactNode) => {
  const store = createMockStore({ loggedInUser: mockUser });
  return render(
    <Provider store={store}>
      {children}
    </Provider>
  );
};
describe('NotificationPreferenceExpandableCard (testID-based)', () => {

  it('should render both notification toggle switches', async () => {
    const { getByTestId } = wrapper(<NotificationPreferenceExpandableCard />);
    await act(async () => {
      fireEvent.press(getByTestId('email-toggle'));
    });
    await act(async () => {
      fireEvent.press(getByTestId('push-toggle'));
    });
    // expect(getByTestId('email-toggle')).toBeTruthy();
    // expect(getByTestId('push-toggle')).toBeTruthy();
  });

    it('should call updateNotificationPreference when email toggle is pressed', async() => {
        const { getByTestId } = wrapper(<NotificationPreferenceExpandableCard/>);
        const emailToggle = getByTestId('email-toggle');

        await act(async () => {
            fireEvent.press(emailToggle);
        });

        expect(mockUpdateNotificationPreference).toHaveBeenCalledWith({
            notificationMethods: [],
        });
    });

    it('should call updateNotificationPreference when push toggle is pressed', async () => {
        const { getByTestId } = wrapper(<NotificationPreferenceExpandableCard />);
        const pushToggle = getByTestId('push-toggle');

        await act(async () => {
            fireEvent.press(pushToggle);
        });

        expect(mockUpdateNotificationPreference).toHaveBeenCalledWith({
            notificationMethods: ['email', 'push'],
        });
    });
});
