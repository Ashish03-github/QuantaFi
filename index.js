/**
 * @format
 */

import 'react-native-gesture-handler';
import {AppRegistry, Text, TextInput} from 'react-native';
import App from './source/App';
import {name as appName} from './app.json';
import {store} from './source/redux/store';
import {Provider} from 'react-redux';
import messaging, { FirebaseMessagingTypes } from '@react-native-firebase/messaging';
import notifee, {AndroidColor, EventType, TimestampTrigger} from '@notifee/react-native';
// import { createNotificationChannel } from './source/utils/FCMService/NotificationUtils';
import AsyncStorage from '@react-native-async-storage/async-storage';
import React from 'react';
import { Colors } from './source/theme';
// import { GestureHandlerRootView } from 'react-native-gesture-handler';

  const handleNotification = (remoteMessage) => {
    const actions = remoteMessage?.data?.isSnoozeable === 'true'
      ? [{
          title: 'Snooze',
          pressAction: { id: 'snooze' }
        }]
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
          ...(actions ? { actions } : {})
        },
        data: {
          reminderId: remoteMessage?.data?.reminderId || '',
          isSnoozeable: remoteMessage?.data?.isSnoozeable || 'false',
        },
      };
      // store.setUnreadNotification({
      //   id: remoteMessage?.data?.reminderId || String(Date.now()),
      //   title: remoteMessage.notification.title,
      //   body : remoteMessage.notification.body,
      //   data : remoteMessage.data
      // })
      notifee.displayNotification(notificationData);
      notifee.incrementBadgeCount(1);
    }
  }

  messaging().setBackgroundMessageHandler(async remoteMessage => {
    //await createNotificationChannel();
    //console.log("setBackgroundMessageHandler =>",remoteMessage)
    // if (remoteMessage.notification) {
    //   const actions = [];
    //   if (remoteMessage?.data?.isSnoozeable === 'true') {
    //     actions.push({
    //       title: 'Snooze',
    //       pressAction: { id: 'snooze' },
    //     });
    //   }

    //   await notifee.displayNotification({
    //     title: remoteMessage.data.title,
    //     body: remoteMessage.data.body,
    //     android: {
    //       channelId: 'default',
    //       smallIcon: 'ic_launcher',
    //       sound: 'default',
    //       color:"red",
    //       pressAction:{
    //         id:"default",
    //         launchActivity:'default'
    //       }
    //     },
    //   });

    //   notifee.incrementBadgeCount(1);
    // }
    handleNotification(remoteMessage)
  });

  // Background Event Listener
  notifee.onBackgroundEvent(async ({ type, detail }) => {
    const { notification, pressAction } = detail;

    if (type === EventType.ACTION_PRESS && detail.pressAction?.id === 'snooze') {
      // const notification = detail.notification;
      // const id = notification.id || String(Date.now());
      // let payload = { id , snoozeDate: '' }
      // await snoozeReminder(payload)
      // await notifee.cancelNotification(id);
      // //const triggerTimestamp = Date.now() + 10 * 60 * 1000;
      // // await notifee.createTriggerNotification(
      // //   {
      // //     id,
      // //     title: notification.title,
      // //     body: notification.body,
      // //     android: {
      // //       channelId: 'default',
      // //       smallIcon: 'ic_launcher',
      // //       pressAction: {
      // //         id: 'default',
      // //       },
      // //       actions: [
      // //         {
      // //           title: 'Snooze',
      // //           pressAction: { id: 'snooze' },
      // //         },
      // //       ],
      // //     },
      // //   },
      // //   {
      // //     type: TriggerType.TIMESTAMP,
      // //     timestamp: triggerTimestamp,
      // //   }
      // // );
      // notifee.decrementBadgeCount(1);
      handleSnooze(notification)
    }

    // if (type === EventType.ACTION_PRESS) {
    //   await AsyncStorage.setItem('navigateFromNotification', 'true');
    //   // Optional: You can also save notification data if needed
    //   await AsyncStorage.setItem('notificationData', JSON.stringify(detail.notification?.data));
    //   // Optional: Store navigation target to access when app opens
    //   // Or directly navigate if NavigationService is correctly initialized
    //   // navigation.navigate('Notifications');
    //   notifee.decrementBadgeCount(1);
    // }
  });

  async function handleSnooze(notification) {
    //console.log("Snoozable notification ==>", notification);
    const reminderId =
      notification?.data?.id ||
      //(notifyData)?.id ||
      notification?.id ||        // Or fallback to notifee notification ID
      String(Date.now());

    if (!reminderId) {
      console.warn('Reminder ID not found for snooze.');
      return;
    }

    let payload = { reminderId: reminderId, days: 1 };
    await snoozeReminder(payload);

    await notifee.cancelNotification(notification?.id || reminderId);
    notifee.decrementBadgeCount(1);
  }

const Main = () => {
  Text.defaultProps = Text.defaultProps || {};
  Text.defaultProps.allowFontScaling = false;
  TextInput.defaultProps = TextInput.defaultProps || {};
  TextInput.defaultProps.allowFontScaling = false;


  // Google sign-in setup
  // React.useEffect(()=>{
    
  // },[])

  return (
    // <GestureHandlerRootView style={{flex: 1}}>
      <Provider store={store}>
        <App />
      </Provider>
    // </GestureHandlerRootView>
  );
};

AppRegistry.registerComponent(appName, () => Main);
