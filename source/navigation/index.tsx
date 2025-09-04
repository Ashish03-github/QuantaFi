import * as React from 'react';
import {
  NavigationContainer,
  NavigationState,
  useNavigation,
} from '@react-navigation/native';
// import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {
  BudgetTrackingScreen,
  DebtManagement,
  ExpensesScreen,
  ForgotPasswordScreen,
  // HomeScreen,
  LoginScreen,
  MyProfile,
  RegisterScreen,
  Reporting,
  SavingScreen,
  SetupBudgetScreen,
  StartScreen,
  WelcomeScreen,
} from '../screens';
import {
  createStackNavigator,
  StackNavigationProp,
  StackScreenProps,
  TransitionPresets,
} from '@react-navigation/stack';
import {
  createDrawerNavigator,
  DrawerScreenProps,
  DrawerNavigationProp,
  DrawerContentComponentProps,
} from '@react-navigation/drawer';
import {retrieveUserData} from '../redux/reducers/login/index.action';
import {fetchLoginSuccess} from '../redux/reducers/login';
import {useDispatch, useSelector} from 'react-redux';
import DrawerNavigation from './DrawerNavigation';
import BillScreen from '../screens/BillScreen';
import AddBills from '../components/pages/Bills/AddBills';
import {IBills} from '../hooks/index.type';
import Savings from '../screens/Savings';
import {GoalDetails} from '../components/pages/Savings';
import AddDebt from '../components/pages/Debt/AddDebt';
import NotificationScreen from '../screens/NotificationScreen';
import BootSplash from 'react-native-bootsplash';
import {RootState} from '../redux/store';

import notifee, {
  EventType,
  AuthorizationStatus,
  Notification,
} from '@notifee/react-native';
import {registerFCMToken} from '../utils/FCMService/FCMToken';
import messaging, {
  FirebaseMessagingTypes,
} from '@react-native-firebase/messaging';
import DeviceInfo, {getUniqueId} from 'react-native-device-info';
import {DeviceEventEmitter} from 'react-native';
import {useSnoozeReminder, useUpdateDeviceToken} from '../hooks';
import {ModalBottomSheet, NotificationSheet} from '../components/common';
import {createNotificationChannel} from '../utils/FCMService/NotificationUtils';
import {timeZone} from '../utils/datetime';
import {useNotificationStore} from '../zustang/store/useNotificationStore';
import {verticalScale} from '../theme/scale';
import {loggedInUserSliceValue} from '../redux/reducers/user';
import {trackScreenForCrash, trackUserForCrash} from '../utils/helper';
import {HomeScreen} from '../modules/Dashboard';

// Analytics imports
import {analyticsService} from '../utils/analytics';

export type RootStackParamList = {
  Root: undefined;
};
export type RootDrawerParamList = {
  Start?: undefined;
  Welcome?: undefined;
  Login?: {email: string; newUser?: boolean};
  ForgotPassword?: {email: string};
  Register?: undefined;
  SetupBudget?: undefined;
  Home: undefined;
  Budget: undefined;
  Expenses: undefined;
  Debt?: undefined;
  AddDebt: {id?: string};
  Notifications?: {fromNotification?: boolean};
  MyProfile?: undefined;
  Bills?: undefined;
  AddBill: {data?: IBills};
  Savings: undefined;
  GoalDetails: {id?: string};
  Reporting: undefined;
  Notification: undefined;
};

export type StackNavigation = StackNavigationProp<RootStackParamList>;
export type Props = StackScreenProps<RootStackParamList>;
const Stack = createStackNavigator<RootStackParamList>();

export type DrawerNavigation = DrawerNavigationProp<RootDrawerParamList>;
export type DrawerProps = DrawerScreenProps<RootDrawerParamList>;
const Drawer = createDrawerNavigator<RootDrawerParamList>();

function Root() {
  return (
    <Drawer.Navigator
      drawerContent={(props: DrawerContentComponentProps) => (
        <DrawerNavigation {...props} />
      )}
      backBehavior="history"
      screenOptions={{
        ...TransitionPresets.SlideFromRightIOS,
        headerShown: false,
      }}
      initialRouteName={'Start'}>
      <Drawer.Screen name="Start" component={StartScreen} />
      <Drawer.Screen name="Login" component={LoginScreen} />
      <Drawer.Screen name="Welcome" component={WelcomeScreen} />
      <Drawer.Screen name="Register" component={RegisterScreen} />
      <Drawer.Screen name="SetupBudget" component={SetupBudgetScreen} />
      <Drawer.Screen name="ForgotPassword" component={ForgotPasswordScreen} />

      <Drawer.Screen name="Home" component={HomeScreen} />
      <Drawer.Screen name="Savings" component={Savings} />
      <Drawer.Screen name="Bills" component={BillScreen} />
      <Drawer.Screen name="AddBill" component={AddBills} />
      <Drawer.Screen name="Reporting" component={Reporting} />
      <Drawer.Screen name="MyProfile" component={MyProfile} />
      <Drawer.Screen name="Debt" component={DebtManagement} />
      <Drawer.Screen name="AddDebt" component={AddDebt} />
      <Drawer.Screen name="GoalDetails" component={GoalDetails} />
      <Drawer.Screen name="Expenses" component={ExpensesScreen} />
      <Drawer.Screen name="Budget" component={BudgetTrackingScreen} />
      <Drawer.Screen name="Notifications" component={NotificationScreen} />
    </Drawer.Navigator>
  );
}

function RootStack() {
  return (
    <>
      <Stack.Navigator
        screenOptions={{
          ...TransitionPresets.SlideFromRightIOS,
          headerShown: false,
        }}
        initialRouteName={'Root'}>
        <Stack.Screen name="Root" component={Root} />
      </Stack.Navigator>
    </>
  );
}

type NotifyData = {
  title?: string;
  body?: string;
  android: {
    channelId: string;
    smallIcon: string;
    actions?: {
      title: string;
      pressAction: {id: string};
    }[];
  };
} | null;

const trackScreenView = (navigationState: NavigationState | undefined) => {
  if (!navigationState) return;

  try {
    const currentRoute = navigationState.routes[navigationState.index];
    if (currentRoute) {
      let screenName = currentRoute.name;
      let screenClass = currentRoute.name;

      // Handle nested navigators
      if (currentRoute.state && currentRoute.state.routes) {
        const nestedRoute =
          currentRoute.state.routes[currentRoute.state.index || 0];
        if (nestedRoute) {
          screenName = `${nestedRoute.name}`;
          screenClass = nestedRoute.name;
        }
      }

      // Track screen view with analytics
      analyticsService.logScreenView(screenName, screenClass);

      // Also log as custom event for additional tracking
      analyticsService.logEvent('screen_view', {
        screen_name: screenName,
        screen_class: screenClass,
        timestamp: new Date().toISOString(),
        navigation_type: 'state_change',
      });
    }
  } catch (error) {
    console.error('Failed to track screen view:', error);
  }
};

export default function App() {
  const dispatch = useDispatch();
  const [dataLoading, setDataLoading] = React.useState<boolean>(false);
  const [isNotify, setIsNotify] = React.useState(false);
  const [notifyData, setNotifyData] = React.useState<NotifyData | null>(null);
  const navigationRef: any = React.createRef();
  const [navigateTo, setNavigateTo] = React.useState<string>('');
  const loginReducer = useSelector((state: RootState) => state.loginReducer);
  const {updateDeviceToken} = useUpdateDeviceToken();
  const {snoozeReminder} = useSnoozeReminder();
  const store = useNotificationStore.getState();
  const loggedInUser = useSelector(loggedInUserSliceValue);

  React.useEffect(() => {
    if (loggedInUser?.user?.userProfile?._id) {
      trackUserForCrash({
        id: loggedInUser.user.userProfile._id,
        email: loggedInUser.user.userProfile.email,
      });
    } else {
      trackUserForCrash();
    }
  }, [loggedInUser]);

  React.useEffect(() => {
    console.log('notifyData', notifyData);
  }, [isNotify, notifyData]);

  React.useEffect(() => {
    const getUserData = async () => {
      setDataLoading(true);
      const data = await retrieveUserData();

      if (data?.success) {
        const newData = {...data, newUser: false};
        dispatch(fetchLoginSuccess(newData));
      }
      setDataLoading(false);
    };
    getUserData();
  }, [dispatch]);

  React.useEffect(() => {
    (async function () {
      if (loginReducer.userDetails?.success) {
        await onNotification();
      }
    })();
  }, [loginReducer]);

  // Analytics initialization and user tracking
  React.useEffect(() => {
    const initializeAnalytics = async () => {
      try {
        // Set user properties when user is logged in
        if (loggedInUser?.user?.userProfile?._id) {
          await analyticsService.setUserId(loggedInUser.user.userProfile._id);

          // Set default user type as free (you can update this based on your user data structure)
          await analyticsService.setUserType('free');

          // console.log('Analytics: User properties set successfully');
        }
      } catch (error) {
        console.error('Failed to initialize analytics:', error);
      }
    };

    initializeAnalytics();
  }, [loggedInUser]);

  async function onNotification() {
    const settings = await notifee.requestPermission();

    if (settings.authorizationStatus < AuthorizationStatus.AUTHORIZED) {
      setIsNotify(true);
    }

    let tokenData = await registerFCMToken();
    console.log('FCM TOKEN =>', tokenData);

    const deviceId = await getUniqueId();
    const formData = {
      fcmToken: tokenData?.fcmToken,
      deviceType: tokenData?.deviceType,
      timeZone: timeZone,
      // unique_device_id: tokenData?.device_type,
    };

    // console.log("Updated Data =>", formData);
    await updateDeviceToken(formData);
    await createNotificationChannel();

    messaging()
      .subscribeToTopic('push-notification')
      .then(() => console.log('Subscribed to topic:', 'QuantaFI Notification'))
      .catch(e => {
        // console.log(e);
      });

    messaging().onMessage(async remoteMessage => {
      //console.log("onMessage",remoteMessage)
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

        store.setUnreadNotification({
          id: String(remoteMessage?.data?.reminderId || ''),
          title: remoteMessage.notification.title,
          body: remoteMessage.notification.body,
          data: remoteMessage?.data,
        });

        // setNavigateTo("Notifications")
        // setNotifyData(notificationData);
        // notifee.displayNotification(notificationData);
        // setIsNotify(true);
        setNavigateTo('Notifications');
        notifee.displayNotification(notificationData);

        // Track notification received event
        try {
          const notificationId = String(
            remoteMessage?.data?.reminderId || `notif_${Date.now()}`,
          );
          const notificationType = String(
            remoteMessage?.data?.type || 'goal_reminder',
          );
          await analyticsService.logNotificationReceived(
            notificationId,
            notificationType,
          );
        } catch (error) {
          console.error('Failed to log notification received:', error);
        }

        setTimeout(() => {
          setNotifyData(notificationData);
          setIsNotify(true);
        }, 2000); // 2-second delay
        DeviceEventEmitter.emit('notificationReceived');
      }

      // await handleNotification(remoteMessage)
    });

    messaging().onNotificationOpenedApp(async remoteMessage => {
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
            pressAction: {
              id: 'default',
              launchActivity: 'default',
            },
            ...(actions ? {actions} : {}),
          },
          data: {
            reminderId: remoteMessage?.data?.reminderId || '',
          },
        };
        store.setUnreadNotification({
          id: String(remoteMessage?.data?.reminderId || ''),
          title: remoteMessage.notification.title,
          body: remoteMessage.notification.body,
          data: remoteMessage?.data,
        });
        setIsNotify(true);
        // setNotifyData(notificationData);
        setNotifyData({
          title: remoteMessage.notification?.title,
          body: remoteMessage.notification?.body,
          android: {
            channelId: 'default',
            smallIcon: 'ic_launcher',
            actions:
              remoteMessage.data?.isSnoozeable === 'true'
                ? [{title: 'Snooze', pressAction: {id: 'snooze'}}]
                : undefined,
          },
        });
        await notifee.displayNotification(notificationData);
        setNavigateTo('Notifications');
      }

      // await handleNotification(remoteMessage)
    });

    notifee.onForegroundEvent(async ({type, detail}) => {
      if (!detail?.notification) return;

      const {notification} = detail;
      const isSnoozeable = notification?.data?.isSnoozeable === 'true';

      switch (type) {
        case EventType.ACTION_PRESS:
          if (detail.pressAction?.id === 'snooze') {
            await handleSnooze(notification);
          }
          break;

        case EventType.PRESS:
          // Track notification clicked event
          try {
            const notificationId = String(
              notification?.data?.reminderId ||
                notification?.id ||
                `notif_${Date.now()}`,
            );
            await analyticsService.logNotificationClicked(
              notificationId,
              'Notifications',
            );
          } catch (error) {
            console.error('Failed to log notification clicked:', error);
          }

          setTimeout(() => {
            setNotifyData({
              title: notification.title,
              body: notification.body,
              android: {
                channelId: 'default',
                smallIcon: 'ic_launcher',
                actions: isSnoozeable
                  ? [
                      {
                        title: 'Snooze',
                        pressAction: {id: 'snooze'},
                      },
                    ]
                  : undefined,
              },
            });
            setIsNotify(true);
          }, 2000);
          setNavigateTo('Notifications');
          break;
      }
    });
  }

  async function handleSnooze(notification: Notification) {
    const reminderId =
      notification?.data?.reminderId ||
      (notifyData as any)?.id ||
      notification?.id ||
      String(Date.now());

    if (!reminderId) {
      console.warn('Reminder ID not found for snooze.');
      return;
    }

    let payload = {reminderId: reminderId, days: 1};
    await snoozeReminder(payload);

    await notifee.cancelNotification(notification?.id || reminderId);
    notifee.decrementBadgeCount(1);
  }

  return (
    <NavigationContainer
      ref={navigationRef}
      onStateChange={state => {
        trackScreenForCrash(state);
        trackScreenView(state);
      }}
      onReady={() => {
        BootSplash.hide({fade: true});
        trackScreenView(navigationRef.current?.getRootState());
      }}>
      <RootStack />

      {notifyData !== null ? (
        <ModalBottomSheet
          open={true}
          height={verticalScale(250)}
          onClose={() => {
            setIsNotify(false);
            setNotifyData(null);
          }}
          title={notifyData?.title || 'New Notification'}>
          <NotificationSheet
            content={
              notifyData?.body ||
              'You have recieved message tap to check notification.'
            }
            isSnoozable={
              notifyData?.android?.actions &&
              notifyData?.android?.actions[0]?.title === 'Snooze'
            }
            onSnooze={async () => {
              // Track snooze action
              try {
                const notificationId = `notif_${Date.now()}`;
                await (analyticsService as any).logEvent(
                  'notification_snoozed',
                  {
                    notification_id: notificationId,
                    action: 'snooze',
                  },
                );
              } catch (error) {
                console.error('Failed to log snooze action:', error);
              }

              await handleSnooze(notifyData);
              setIsNotify(false);
              setNotifyData(null);
            }}
            onCancel={() => {
              // Track cancel action
              try {
                const notificationId = `notif_${Date.now()}`;
                (analyticsService as any).logEvent('notification_dismissed', {
                  notification_id: notificationId,
                  action: 'cancel',
                });
              } catch (error) {
                console.error('Failed to log cancel action:', error);
              }

              setIsNotify(false);
              setNotifyData(null);
            }}
            onPress={() => {
              // Track notification sheet press
              try {
                const notificationId = `notif_${Date.now()}`;
                (analyticsService as any).logEvent(
                  'notification_sheet_pressed',
                  {
                    notification_id: notificationId,
                    screen_redirect: navigateTo,
                  },
                );
              } catch (error) {
                console.error('Failed to log sheet press:', error);
              }

              setIsNotify(false);
              setNotifyData(null);
              navigationRef.current.navigate(navigateTo);
            }}
          />
        </ModalBottomSheet>
      ) : null}
    </NavigationContainer>
  );
}

// Custom hook for screen tracking
//
// This hook automatically tracks when a screen comes into focus using Firebase Analytics.
// It logs both the standard Firebase screen_view event and a custom screen_view event
// with additional metadata.
//
// Usage in screen components:
//
// 1. Basic usage:
// import { useScreenTracking } from '../navigation';
//
// function MyScreen() {
//   useScreenTracking('MyScreen');
//   return <View>...</View>;
// }
//
// 2. With custom screen class:
// function MyScreen() {
//   useScreenTracking('MyScreen', 'MyScreenClass');
//   return <View>...</View>;
// }
//
// 3. For nested navigators:
// function MyScreen() {
//   useScreenTracking('Root_MyScreen', 'MyScreen');
//   return <View>...</View>;
// }
//
// The hook will automatically:
// - Track screen focus events
// - Log to Firebase Analytics using logScreenView
// - Log custom events with additional metadata
// - Handle cleanup when component unmounts
export const useScreenTracking = (screenName: string, screenClass?: string) => {
  const navigation = useNavigation();

  React.useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      // Track screen focus with analytics
      analyticsService.logScreenView(screenName, screenClass || screenName);

      // Also log as custom event for additional tracking
      analyticsService.logEvent('screen_view', {
        screen_name: screenName,
        screen_class: screenClass || screenName,
        timestamp: new Date().toISOString(),
        navigation_type: 'focus',
      });
    });

    return unsubscribe;
  }, [navigation, screenName, screenClass]);
};
