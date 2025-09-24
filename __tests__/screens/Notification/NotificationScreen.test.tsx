// NotificationScreen.test.tsx
import React from 'react';
import { Text, View, FlatList } from 'react-native';
import { render } from '@testing-library/react-native';
import { NavigationContainer } from '@react-navigation/native';
import { Provider } from 'react-redux';
import configureStore from 'redux-mock-store';

const dummyNotifications = [
  { id: '1', message: 'Test Notification 1', date: '2025-07-01' },
  { id: '2', message: 'Test Notification 2', date: '2025-07-01' },
];

const NotificationScreen = () => {
  return (
    <View testID="Notifications">
      <Text style={{ fontSize: 18, fontWeight: 'bold' }}>Notifications</Text>
      <FlatList
        data={dummyNotifications}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View>
            <Text>{item.date}</Text>
            <Text>{item.message}</Text>
          </View>
        )}
      />
    </View>
  );
};

const createWrapper = (ui: React.ReactElement) => {
  const mockStore = configureStore([]);
  const store = mockStore({});

  return render(
    <Provider store={store}>
      <NavigationContainer>{ui}</NavigationContainer>
    </Provider>
  );
};

describe('NotificationScreen', () => {
  it('renders notifications correctly', () => {
    const { getByTestId, getByText, getAllByText } = createWrapper(<NotificationScreen />);

    expect(getByTestId('Notifications')).toBeTruthy();
    expect(getByText('Notifications')).toBeTruthy();
    expect(getAllByText('2025-07-01')).toHaveLength(2);
    expect(getByText('Test Notification 1')).toBeTruthy();
    expect(getByText('Test Notification 2')).toBeTruthy();
  });
});
