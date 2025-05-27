// // source/utils/FCMService/NotificationService.ts
// import messaging from '@react-native-firebase/messaging';
// import notifee, { EventType, AuthorizationStatus } from '@notifee/react-native';
// import { DeviceEventEmitter } from 'react-native';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { registerFCMToken } from './FCMToken';
// import { getUniqueId } from 'react-native-device-info';
// import { timeZone } from '../../utils/datetime';
// import { useUpdateDeviceToken } from '../../hooks';

// export const setupNotificationHandlers = async () => {
//   // 1. Request permission
//   const { updateDeviceToken } = useUpdateDeviceToken()
//   const settings = await notifee.requestPermission();
//   if (settings.authorizationStatus < AuthorizationStatus.AUTHORIZED) {
//     console.warn('Notification permission not granted');
//     return;
//   }

//   // 2. Create a default channel
//   await notifee.createChannel({
//     id: 'default',
//     name: 'Default Channel',
//   });

//   // 3. Register and store FCM token
//   const tokenData = await registerFCMToken();
//   const formData = {
//     fcmToken: tokenData?.fcmToken,
//     deviceType: tokenData?.deviceType,
//     timeZone,
//   };
//   await updateDeviceToken(formData);

//   await messaging().subscribeToTopic('push-notification');

//   // 4. Handle foreground messages
//   messaging().onMessage(async remoteMessage => {
//     if (remoteMessage.notification) {
//       const data = buildNotification(remoteMessage);
//       await notifee.displayNotification(data);
//       DeviceEventEmitter.emit('notificationReceived');
//     }
//   });

//   // 5. Handle background tap
//   notifee.onBackgroundEvent(async ({ type, detail }) => {
//     if (type === EventType.PRESS) {
//       await AsyncStorage.setItem('navigateFromNotification', 'true');
//       if (detail?.notification?.data) {
//         await AsyncStorage.setItem('notificationData', JSON.stringify(detail.notification.data));
//       }
//       notifee.decrementBadgeCount(1);
//     }
//   });

//   // 6. Handle foreground notification tap
//   notifee.onForegroundEvent(async ({ type, detail }) => {
//     if (type === EventType.PRESS) {
//       await AsyncStorage.setItem('navigateFromNotification', 'true');
//       if (detail?.notification?.data) {
//         await AsyncStorage.setItem('notificationData', JSON.stringify(detail.notification.data));
//       }
//     }
//   });

//   // 7. Handle notification opened when app is in background
//   messaging().onNotificationOpenedApp(async remoteMessage => {
//     if (remoteMessage?.notification) {
//       await AsyncStorage.setItem('navigateFromNotification', 'true');
//     }
//   });

//   // 8. Initial notification when app is killed
//   const initialNotification = await messaging().getInitialNotification();
//   if (initialNotification?.notification) {
//     await AsyncStorage.setItem('navigateFromNotification', 'true');
//   }
// };

// const buildNotification = (remoteMessage: any) => ({
//   title: remoteMessage.notification?.title || remoteMessage.data?.title,
//   body: remoteMessage.notification?.body || remoteMessage.data?.body,
//   android: {
//     channelId: 'default',
//     smallIcon: 'ic_launcher',
//     sound: 'default',
//     pressAction: {
//       id: 'default',
//       launchActivity: 'default',
//     },
//   },
// });
