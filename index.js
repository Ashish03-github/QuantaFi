/**
 * @format
 */

import 'react-native-gesture-handler';
import {AppRegistry, Text, TextInput} from 'react-native';
import App from './source/App';
import {name as appName} from './app.json';
import {store} from './source/redux/store';
import {Provider} from 'react-redux';
import messaging from '@react-native-firebase/messaging';
import notifee, {EventType} from '@notifee/react-native';
import { createNotificationChannel } from './source/utils/FCMService/NotificationUtils';


messaging().setBackgroundMessageHandler(async remoteMessage => {
  await createNotificationChannel()
  await notifee.displayNotification({
    title: remoteMessage.notification.title,
    body: remoteMessage.notification.body,
    android: {
      channelId: 'default',
      smallIcon: 'ic_launcher', // optional, defaults to 'ic_launcher'.
      largeIcon: 'ic_launcher', // optional, defaults to 'ic_launcher'.
      circularLargeIcon: 'ic_launcher_round',
      sound:"default"
      // pressAction is needed if you want the notification to open the app when pressed
    },
  });

  notifee.incrementBadgeCount(1);
});

// Background Event Listener
notifee.onBackgroundEvent(async ({type, detail}) => {
  const {notification, pressAction} = detail;

  if (type === EventType.ACTION_PRESS) {
    await notifee.cancelNotification(notification.id);

    notifee.decrementBadgeCount(1);
  }
});

const Main = () => {
  Text.defaultProps = Text.defaultProps || {};
  Text.defaultProps.allowFontScaling = false;
  TextInput.defaultProps = TextInput.defaultProps || {};
  TextInput.defaultProps.allowFontScaling = false;

  return (
    <Provider store={store}>
      <App />
    </Provider>
  );
};

AppRegistry.registerComponent(appName, () => Main);
