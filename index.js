/**
 * @format
 */

import 'react-native-gesture-handler';
import {AppRegistry, Text, TextInput, LogBox} from 'react-native';

// Ignore require cycle warnings from victory-native
LogBox.ignoreLogs(['Require cycle: node_modules/victory']);
import App from './source/App';
import {name as appName} from './app.json';
import {store} from './source/redux/store';
import {Provider} from 'react-redux';
import messaging from '@react-native-firebase/messaging';
import notifee, {EventType} from '@notifee/react-native';
import React from 'react';

const handleNotification = remoteMessage => {
  const actions =
    remoteMessage?.data?.isSnoozeable === 'true'
      ? [
          {
            title: 'Snooze',
            pressAction: {id: 'snooze'},
          },
        ]
      : undefined;

  if (remoteMessage.notification) {
    const notificationData = {
      title: remoteMessage.notification.title,
      body: remoteMessage.notification.body,
      android: {
        channelId: 'default',
        smallIcon: 'ic_launcher',
        sound: 'default',
        pressAction: {
          id: 'default',
          launchActivity: 'default',
        },
        ...(actions ? {actions} : {}),
      },
      data: {
        reminderId: remoteMessage?.data?.reminderId || '',
        isSnoozeable: remoteMessage?.data?.isSnoozeable || 'false',
      },
    };
    notifee.displayNotification(notificationData);
    notifee.incrementBadgeCount(1);
  }
};

messaging().setBackgroundMessageHandler(async remoteMessage => {
  handleNotification(remoteMessage);
});

// Background Event Listener
notifee.onBackgroundEvent(async ({type, detail}) => {
  const {notification, pressAction} = detail;
  if (type === EventType.ACTION_PRESS && detail.pressAction?.id === 'snooze') {
    handleSnooze(notification);
  }
});

async function handleSnooze(notification) {
  const reminderId =
    notification?.data?.id || notification?.id || String(Date.now());

  if (!reminderId) {
    console.warn('Reminder ID not found for snooze.');
    return;
  }

  let payload = {reminderId: reminderId, days: 1};
  await snoozeReminder(payload);

  await notifee.cancelNotification(notification?.id || reminderId);
  notifee.decrementBadgeCount(1);
}

const Main = () => {
  Text.defaultProps = {};
  Text.defaultProps.allowFontScaling = false;

  TextInput.defaultProps = {};
  TextInput.defaultProps.allowFontScaling = false;

  return (
    <Provider store={store}>
      <App />
    </Provider>
  );
};

AppRegistry.registerComponent(appName, () => Main);
