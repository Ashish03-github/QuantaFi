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
import notifee, {AndroidColor, EventType} from '@notifee/react-native';
import { createNotificationChannel } from './source/utils/FCMService/NotificationUtils';
import AsyncStorage from '@react-native-async-storage/async-storage';
import React from 'react';
import { Colors } from './source/theme';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

messaging().setBackgroundMessageHandler(async remoteMessage => {
  await createNotificationChannel();
  if (remoteMessage.notification) {
    await notifee.displayNotification({
      title: remoteMessage.data.title,
      body: remoteMessage.data.body,
      android: {
        channelId: 'default',
        smallIcon: 'ic_launcher',
        sound: 'default',
        color:"red",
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
