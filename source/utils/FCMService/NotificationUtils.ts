import notifee, {
  AndroidImportance,
  AndroidColor,
  AndroidStyle,
} from '@notifee/react-native';

/**
 * Ensure the notification channel exists before displaying.
 */
export async function createNotificationChannel() {
  await notifee.createChannel({
    id: 'default',
    name: 'Default Channel',
    sound: 'default',
    importance: AndroidImportance.HIGH,
  });
}

/**
 * Triggers a styled notification manually.
 * @param title Notification title
 * @param body Notification message/body
 */
export async function notifyNow(title: string, body: string) {
  await createNotificationChannel();

  await notifee.displayNotification({
    title,
    body,
    android: {
      channelId: 'default',
      smallIcon: 'ic_launcher',
      color: '#6200EE',
      sound: 'default',
      pressAction: {
        id: 'default',
      },
      style: {
        type: AndroidStyle.BIGTEXT,
        text: body,
      },
    },
  });

  await notifee.incrementBadgeCount();
}
