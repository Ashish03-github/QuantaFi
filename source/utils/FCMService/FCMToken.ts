import {Platform} from 'react-native';
import messaging from '@react-native-firebase/messaging';
import notifee from '@notifee/react-native';

export async function registerFCMToken() {
  try {
    if (Platform.OS === 'ios') {
      await notifee.requestPermission();
      await messaging().registerDeviceForRemoteMessages();
      await messaging().setAutoInitEnabled(true);
    } else {
      // Register the device with FCM
      await messaging().registerDeviceForRemoteMessages();
    }

    // Get the token
    const token = await messaging().getToken();
        
    await messaging()
      .subscribeToTopic("QuantaFIGrp")
      .then(() => {
        // console.log(`Subscribed to topic: QuantaFIGrp`);
      })
      .catch(error => {
        // console.error('Error subscribing to topic:', error);
      });

    return {
      fcmToken: token,
      deviceType: Platform.OS === 'ios' ? 'ios' : 'android',
    };
  } catch (error) {
    // console.log('registerFCMTokenError', error);
  }
}

export async function deleteFCMToken() {
  try {
    // Delete the device with FCM
    await messaging().unregisterDeviceForRemoteMessages();
  } catch (error) {
    // console.log('deleteFCMTokenError', error);
  }
}
