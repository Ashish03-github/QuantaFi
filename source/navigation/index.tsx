import * as React from 'react';
import {
  NavigationContainer,
  NavigationState,
  useNavigation,
} from '@react-navigation/native';
// import {createNativeStackNavigator} from '@react-navigation/native-stack';
// import {
//   ForgotPasswordScreen,
//   LoginScreen,
//   RegisterScreen,
//   SetupBudgetScreen,
//   StartScreen,
//   WelcomeScreen,
// } from '../screens';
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
import {BillsScreen, AddBillsScreen} from '../modules/Bills';
import {MyProfile} from '../modules/Profile/Index';
import {IBills} from '../modules/Bills/types';
import {GoalDetails} from '../modules/Savings/components';
import {NotificationScreen} from '../modules/Notification';
import BootSplash from 'react-native-bootsplash';
import {RootState} from '../redux/store';

import notifee, {
  EventType,
  AuthorizationStatus,
  Notification,
} from '@notifee/react-native';
import {registerFCMToken} from '../utils/fcmService/FCMToken';
import messaging from '@react-native-firebase/messaging';
import {getUniqueId} from 'react-native-device-info';
import {DeviceEventEmitter} from 'react-native';
import {useUpdateDeviceToken} from '../hooks';
import {useSnoozeReminder} from '../modules/Dashboard/hooks';
import {ModalBottomSheet, NotificationSheet} from '../components/common';
import {createNotificationChannel} from '../utils/fcmService/NotificationUtils';
import {timeZone} from '../utils/datetime';
import {useNotificationStore} from '../zustang/store/useNotificationStore';
import {verticalScale} from '../theme/scale';
import {loggedInUserSliceValue} from '../redux/reducers/user';
import {trackScreenForCrash, trackUserForCrash} from '../utils/helper';
import {HomeScreen} from '../modules/Dashboard';

// Analytics imports
import {analyticsService} from '../utils/analytics';
import {ReportingScreen} from '../modules/Reporting';
import {ExpensesScreen} from '../modules/Expenses';
import Savings from '../modules/Savings/screens/Savings';
import {DebtManagementScreen, AddDebtScreen} from '../modules/Debt';
import {BudgetTrackingScreen} from '../modules/Budget';
import {
  SetupBudgetScreen,
  StartScreen,
  WelcomeScreen,
} from '../modules/PreAuth';
import {
  ForgotPasswordScreen,
  LoginScreen,
  RegisterScreen,
} from '../modules/Auth/Index';
import {
  // AccountDetailsScreen,
  PlaidSuccessScreen,
  PlaidErrorScreen,
  // BankAccountsScreen,
} from '../modules/Plaid/screens';
import BankAccountsScreen from '../modules/Plaid/screens/BankAccountsScreen';
import AccountDetailsScreen from '../modules/Plaid/screens/AccountDetailsScreen';
import AllTransactionsScreen from '../modules/Plaid/screens/AllTransactionsScreen';
import {InstitutionConnection} from '../modules/Plaid/types';
import BiometricAuthGuard from '../components/common/BiometricAuthGuard';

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

  // Banking
  BankAccounts: undefined;
  AccountDetails: {data: InstitutionConnection};
  AllTransactions: {
    itemId?: string;
    accountId?: string;
    institutionName?: string;
    useMockData?: boolean;
    isImporting?: boolean;
    importProgress?: {
      current: number;
      total: number;
    };
  };
  PlaidSuccess: {
    institutionName?: string;
    accountsCount?: number;
    accounts?: any[];
    recentTransactions?: any[];
    totalBalance?: number;
    connectionDate?: string;
  };
  PlaidError: {
    errorType?:
      | 'connection'
      | 'authentication'
      | 'server'
      | 'timeout'
      | 'item_login_required'
      | 'invalid_credentials'
      | 'institution_down'
      | 'mfa_required'
      | 'general';
    errorMessage?: string;
    errorCode?: string;
    institutionName?: string;
    timestamp?: string;
    onRetry?: () => void;
    technicalDetails?: string;
  };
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
      <Drawer.Screen name="Bills" component={BillsScreen} />
      <Drawer.Screen name="AddBill" component={AddBillsScreen} />
      <Drawer.Screen name="Reporting" component={ReportingScreen} />
      <Drawer.Screen name="MyProfile" component={MyProfile} />
      <Drawer.Screen name="Debt" component={DebtManagementScreen} />
      <Drawer.Screen name="AddDebt" component={AddDebtScreen} />
      <Drawer.Screen name="GoalDetails" component={GoalDetails} />
      <Drawer.Screen name="Expenses" component={ExpensesScreen} />
      <Drawer.Screen name="Budget" component={BudgetTrackingScreen} />
      <Drawer.Screen name="Notifications" component={NotificationScreen} />

      {/* Banking Screen */}
      <Drawer.Screen name="BankAccounts" component={BankAccountsScreen} />
      <Drawer.Screen name="AccountDetails" component={AccountDetailsScreen} />
      <Drawer.Screen name="AllTransactions" component={AllTransactionsScreen} />
      {/* <Drawer.Screen name="PlaidSuccess" component={PlaidSuccessScreen} />
      <Drawer.Screen name="PlaidError" component={PlaidErrorScreen} /> */}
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
  if (!navigationState) {
    return;
  }

  try {
    const currentRoute = navigationState.routes[navigationState.index];
    if (currentRoute) {
      let screenName = currentRoute.name;
      let screenClass = currentRoute.name;

      if (currentRoute.state && currentRoute.state.routes) {
        const nestedRoute =
          currentRoute.state.routes[currentRoute.state.index || 0];
        if (nestedRoute) {
          screenName = `${nestedRoute.name}`;
          screenClass = nestedRoute.name;
        }
      }
      analyticsService.logScreenView(screenName, screenClass);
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
  const [isNotify, setIsNotify] = React.useState(false);
  const [navigateTo, setNavigateTo] = React.useState<string>('');
  const [dataLoading, setDataLoading] = React.useState<boolean>(false);
  const [notifyData, setNotifyData] = React.useState<NotifyData | null>(null);

  const navigationRef: any = React.createRef();
  const {snoozeReminder} = useSnoozeReminder();
  const store = useNotificationStore.getState();
  const {updateDeviceToken} = useUpdateDeviceToken();
  const loggedInUser = useSelector(loggedInUserSliceValue);
  const loginReducer = useSelector((state: RootState) => state.loginReducer);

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

  React.useEffect(() => {
    const initializeAnalytics = async () => {
      try {
        if (loggedInUser?.user?.userProfile?._id) {
          await analyticsService.setUserId(loggedInUser.user.userProfile._id);
          await analyticsService.setUserType('free');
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

    await updateDeviceToken(formData);
    await createNotificationChannel();

    messaging()
      .subscribeToTopic('push-notification')
      .then(() => console.log('Subscribed to topic:', 'QuantaFI Notification'))
      .catch(e => {
        // console.log(e);
      });

    messaging().onMessage(async remoteMessage => {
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
          id: remoteMessage?.data?.reminderId,
          title: remoteMessage.notification.title,
          body: remoteMessage.notification.body,
          data: remoteMessage?.data,
        });
        setNavigateTo('Notifications');
        notifee.displayNotification(notificationData);
        setTimeout(() => {
          setNotifyData(notificationData);
          setIsNotify(true);
        }, 2000);
        DeviceEventEmitter.emit('notificationReceived');
      }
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
          id: remoteMessage?.data?.reminderId,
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
      if (!detail?.notification) {
        return;
      }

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

  // Check if user is logged in
  const isUserLoggedIn = !!loginReducer.userDetails?.success;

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
      <BiometricAuthGuard isUserLoggedIn={isUserLoggedIn}>
        <RootStack />
      </BiometricAuthGuard>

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
