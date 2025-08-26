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
import React, {useEffect} from 'react';
import {useSnoozeReminder} from './source/hooks';

const Main = () => {
  return (
    <Provider store={store}>
      <MainApp />
    </Provider>
  );
};

const MainApp = () => {
  const {snoozeReminder} = useSnoozeReminder();

  useEffect(() => {
    // FCM background handler
    messaging().setBackgroundMessageHandler(async remoteMessage => {
      handleNotification(remoteMessage);
    });

    // Notifee background event handler
    notifee.onBackgroundEvent(async ({type, detail}) => {
      const {notification, pressAction} = detail;

      if (type === EventType.ACTION_PRESS && pressAction?.id === 'snooze') {
        handleSnooze(notification);
      }
    });
  }, []);

  const handleNotification = remoteMessage => {
    const actions =
      remoteMessage?.data?.isSnoozeable === 'true'
        ? [{title: 'Snooze', pressAction: {id: 'snooze'}}]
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

  async function handleSnooze(notification) {
    const reminderId =
      notification?.data?.id || notification?.id || String(Date.now());

    if (!reminderId) {
      console.warn('Reminder ID not found for snooze.');
      return;
    }

    let payload = {reminderId, days: 1};
    await snoozeReminder(payload);

    await notifee.cancelNotification(notification?.id || reminderId);
    notifee.decrementBadgeCount(1);
  }

  // prevent font scaling
  Text.defaultProps = Text.defaultProps || {};
  Text.defaultProps.allowFontScaling = false;

  TextInput.defaultProps = TextInput.defaultProps || {};
  TextInput.defaultProps.allowFontScaling = false;

  return <App />;
};

AppRegistry.registerComponent(appName, () => Main);

// Old Code
// import 'react-native-gesture-handler';
// import {AppRegistry, Text, TextInput} from 'react-native';
// import App from './source/App';
// import {name as appName} from './app.json';
// import {store} from './source/redux/store';
// import {Provider} from 'react-redux';
// import messaging from '@react-native-firebase/messaging';
// import notifee, {AndroidColor, EventType, TimestampTrigger} from '@notifee/react-native';
// import React from 'react';

//   const handleNotification = (remoteMessage) => {
//     const actions = remoteMessage?.data?.isSnoozeable === 'true'
//       ? [{
//           title: 'Snooze',
//           pressAction: { id: 'snooze' }
//         }]
//       : undefined;

//     if (remoteMessage.notification) {
//       const notificationData = {
//         title: remoteMessage.notification.title,
//         body: remoteMessage.notification.body,
//         android: {
//           channelId: 'default',
//           smallIcon: 'ic_launcher',
//           sound: 'default',
//           pressAction: {
//             id: 'default',
//             launchActivity: 'default',
//           },
//           ...(actions ? { actions } : {})
//         },
//         data: {
//           reminderId: remoteMessage?.data?.reminderId || '',
//           isSnoozeable: remoteMessage?.data?.isSnoozeable || 'false',
//         },
//       };
//       notifee.displayNotification(notificationData);
//       notifee.incrementBadgeCount(1);
//     }
//   }

//   messaging().setBackgroundMessageHandler(async remoteMessage => {
//     handleNotification(remoteMessage)
//   });

//   // Background Event Listener
//   notifee.onBackgroundEvent(async ({ type, detail }) => {
//     const { notification, pressAction } = detail;

//     if (type === EventType.ACTION_PRESS && detail.pressAction?.id === 'snooze') {
//       handleSnooze(notification)
//     }
//   });

//   async function handleSnooze(notification) {
//     const reminderId =
//       notification?.data?.id ||
//       notification?.id ||
//       String(Date.now());

//     if (!reminderId) {
//       console.warn('Reminder ID not found for snooze.');
//       return;
//     }

//     let payload = { reminderId: reminderId, days: 1 };
//     await snoozeReminder(payload);

//     await notifee.cancelNotification(notification?.id || reminderId);
//     notifee.decrementBadgeCount(1);
//   }

// const Main = () => {

//   // if (Text.defaultProps == null) {
//     Text.defaultProps = {};
//     Text.defaultProps.allowFontScaling = false;
//   // }

//   // if (TextInput.defaultProps == null) {
//     TextInput.defaultProps = {};
//     TextInput.defaultProps.allowFontScaling = false;
//   // }

//   return (
//     <Provider store={store}>
//       <App />
//     </Provider>
//   );
// };

// AppRegistry.registerComponent(appName, () => Main);
