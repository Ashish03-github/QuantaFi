// // source/utils/NotificationService.ts

// import messaging, { FirebaseMessagingTypes } from '@react-native-firebase/messaging';
// import notifee, { EventType, Notification } from '@notifee/react-native';
// import { useSnoozeReminder } from '../../hooks';

// const { snoozeReminder } = useSnoozeReminder()

// export const setupNotifications = () => {
//   messaging().setBackgroundMessageHandler(async remoteMessage => {
//     await handleNotification(remoteMessage);
//   });

//   notifee.onBackgroundEvent(async ({ type, detail }) => {
//     if (type === EventType.ACTION_PRESS && detail.pressAction?.id === 'snooze') {
//       await handleSnooze(detail.notification as any);
//     }
//   });
// };

// const handleNotification = async (remoteMessage:FirebaseMessagingTypes.RemoteMessage) => {
//   try {
//     const actions = remoteMessage?.data?.isSnoozeable === 'true'
//       ? [{
//           title: 'Snooze',
//           pressAction: { id: 'snooze' },
//         }]
//       : undefined;

//     if (remoteMessage.notification) {
//       await notifee.displayNotification({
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
//           ...(actions ? { actions } : {}),
//         },
//         data: {
//           reminderId: remoteMessage?.data?.reminderId || '',
//           isSnoozeable: remoteMessage?.data?.isSnoozeable || 'false',
//         },
//       });

//       await notifee.incrementBadgeCount(1);
//     }
//   } catch (err) {
//     console.error('Failed to handle notification:', err);
//   }
// };

// const handleSnooze = async (notification:Notification) => {
//   try {
//     const reminderId =
//       notification?.data?.id ||
//       notification?.id ||
//       String(Date.now());

//     if (!reminderId) return;

//     await snoozeReminder({ reminderId, days: 1 });

//     await notifee.cancelNotification(notification.id || reminderId);
//     await notifee.decrementBadgeCount(1);
//   } catch (err) {
//     console.error('Failed to snooze notification:', err);
//   }
// };
