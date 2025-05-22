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
import { navigate } from './source/utils/FCMService/NavigationServices';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import React from 'react';
import { configureGoogleSignIn } from './source/utils/SignInServices/googleSignInServices';
import { GoogleSignin } from '@react-native-google-signin/google-signin';

messaging().setBackgroundMessageHandler(async remoteMessage => {
  if (remoteMessage.notification) {
    await createNotificationChannel();

    await notifee.displayNotification({
      title: remoteMessage.data.title,
      body: remoteMessage.data.body,
      android: {
        channelId: 'default',
        smallIcon: 'ic_launcher',
        sound: 'default',
        pressAction:{
          id:"default",
          launchActivity:'default'
        }
      },
    });

    notifee.incrementBadgeCount(1);
  }
});

// Background Event Listener
notifee.onBackgroundEvent(async ({ type, detail }) => {
  const { notification, pressAction } = detail;

  if (type === EventType.ACTION_PRESS) {
    await AsyncStorage.setItem('navigateFromNotification', 'true');
    // Optional: You can also save notification data if needed
    await AsyncStorage.setItem('notificationData', JSON.stringify(detail.notification?.data));
    // Optional: Store navigation target to access when app opens
    // Or directly navigate if NavigationService is correctly initialized
    // navigation.navigate('Notifications');
    notifee.decrementBadgeCount(1);
  }
});

GoogleSignin.configure({
  scopes: ['email'],
  webClientId: '739922298425-ptddkpd5rt8gg2kqoaf4t87ih2941nk3.apps.googleusercontent.com',
  offlineAccess: true,
  forceCodeForRefreshToken: true,
  profileImageSize: 120
});

const Main = () => {
  Text.defaultProps = Text.defaultProps || {};
  Text.defaultProps.allowFontScaling = false;
  TextInput.defaultProps = TextInput.defaultProps || {};
  TextInput.defaultProps.allowFontScaling = false;


  // Google sign-in setup
  // React.useEffect(()=>{
    
  // },[])

  return (
    <Provider store={store}>
      <App />
    </Provider>
  );
};

AppRegistry.registerComponent(appName, () => Main);
