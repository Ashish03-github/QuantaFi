import * as React from 'react';
import {NavigationContainer, useNavigation} from '@react-navigation/native';
// import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {
  BudgetTrackingScreen,
  DebtManagement,
  ExpensesScreen,
  ForgotPasswordScreen,
  HomeScreen,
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

import notifee, { EventType, AuthorizationStatus, Notification } from '@notifee/react-native';
import {registerFCMToken} from '../utils/FCMService/FCMToken';
import messaging, { FirebaseMessagingTypes } from '@react-native-firebase/messaging';
import DeviceInfo, {getUniqueId} from 'react-native-device-info';
import {DeviceEventEmitter} from 'react-native';
import {useSnoozeReminder, useUpdateDeviceToken} from '../hooks';
import BottomSheet from '../components/common/BottomSheet';
import { ModalBottomSheet, NotificationSheet } from '../components/common';
import { createNotificationChannel } from '../utils/FCMService/NotificationUtils';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { timeZone } from '../utils/datetime';
import { useNotificationStore } from '../zustang/store/useNotificationStore';
import { verticalScale } from '../theme/scale';
// import { navigate, navigationRef } from '../utils/FCMService/NavigationServices';
// import notifee, { EventType } from '@notifee/react-native';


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
  Notifications?: { fromNotification?: boolean };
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
        {/* <Stack.Screen name="Start" component={StartScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
      <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
      <Stack.Screen name="Welcome" component={WelcomeScreen} />
      <Stack.Screen name="SetupBudget" component={SetupBudgetScreen} /> */}

        <Stack.Screen name="Root" component={Root} />
        {/* <Stack.Screen name="Home" component={HomeScreen} /> */}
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
      pressAction: { id: string };
    }[];
  };
} | null;

export default function App() {
  const dispatch = useDispatch();
  const [dataLoading, setDataLoading] = React.useState<boolean>(false);
  const [isNotify, setIsNotify] = React.useState(false);
  const [notifyData, setNotifyData] = React.useState<NotifyData | null>(null);
  const navigationRef:any = React.createRef()
  const [ navigateTo, setNavigateTo ] = React.useState<string>('')
  const loginReducer = useSelector((state: RootState) => state.loginReducer);
  const { updateDeviceToken } = useUpdateDeviceToken();
  const { snoozeReminder } = useSnoozeReminder()
  const store = useNotificationStore.getState();

  React.useEffect(() => {
    // console.log('notifyData', notifyData);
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

  async function onNotification() {
    // Request permissions (required for iOS)
    const settings = await notifee.requestPermission();
    
    if (settings.authorizationStatus < AuthorizationStatus.AUTHORIZED) {
      setIsNotify(true);
    }

    let tokenData = await registerFCMToken();
    // console.log("FCM TOKEN =>",tokenData)
    
    const deviceId = await getUniqueId();
    const formData = {
      fcmToken: tokenData?.fcmToken,
      deviceType: tokenData?.deviceType,
      timeZone:timeZone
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

    messaging().onMessage( async remoteMessage => {
      //console.log("onMessage",remoteMessage)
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

        store.setUnreadNotification({
          id:remoteMessage?.data?.reminderId || '',
          title: remoteMessage.notification.title,
          body: remoteMessage.notification.body,
          data: remoteMessage?.data,
        });

        // setNavigateTo("Notifications")
        // setNotifyData(notificationData);
        // notifee.displayNotification(notificationData);
        // setIsNotify(true);
        setNavigateTo("Notifications");
        notifee.displayNotification(notificationData);
        setTimeout(() => {
          setNotifyData(notificationData);
          setIsNotify(true);
        }, 2000); // 2-second delay
        DeviceEventEmitter.emit('notificationReceived');
      }

      // await handleNotification(remoteMessage)
    });


    messaging().onNotificationOpenedApp(async remoteMessage => {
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
            pressAction:{
              id:"default",
              launchActivity:'default'
            },
            ...(actions ? { actions } : {})
          },
          data: {
            reminderId: remoteMessage?.data?.reminderId || '',
          }
        };
        store.setUnreadNotification({
          id:remoteMessage?.data?.reminderId || '',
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
            actions: remoteMessage.data?.isSnoozeable === 'true'
              ? [{ title: 'Snooze', pressAction: { id: 'snooze' } }]
              : undefined
          }
        });
        await notifee.displayNotification(notificationData);
        setNavigateTo("Notifications");
      }

      // await handleNotification(remoteMessage)
    });

    notifee.onForegroundEvent(async ({ type, detail }) => {
      if (!detail?.notification) return;

      const { notification } = detail;
      const isSnoozeable = notification?.data?.isSnoozeable === 'true';

      switch (type) {
        case EventType.ACTION_PRESS:
          if (detail.pressAction?.id === 'snooze') {
            await handleSnooze(notification);
          }
          break;

        case EventType.PRESS:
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
                        pressAction: { id: 'snooze' },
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
    //console.log("Snoozable notification ==>", notification);

    const reminderId =
      notification?.data?.reminderId ||
      (notifyData as any)?.id ||
      notification?.id ||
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

  // const handleNotification = async (remoteMessage: FirebaseMessagingTypes.RemoteMessage) => {
  //   // console.log("Remote notification =>",remoteMessage)
  //   if (remoteMessage.notification) {
  //     // const actions = [];
  //     // if (remoteMessage?.data?.isSnoozeable === 'true') {
  //     //   actions.push({
  //     //     title: 'Snooze',
  //     //     pressAction: { id: 'snooze' },
  //     //   });
  //     // }

  //     // const notificationData = {
  //     //   id: remoteMessage?.data?.reminderId,
  //     //   title: remoteMessage.notification.title,
  //     //   body: remoteMessage.notification.body,
  //     //   android: {
  //     //     channelId: 'default',
  //     //     smallIcon: 'ic_launcher',
  //     //     sound: "default",
  //     //     pressAction: {
  //     //       id: "default",
  //     //       launchActivity: 'default'
  //     //     },
  //     //     actions
  //     //   },
  //     //   data: {
  //     //     reminderId: remoteMessage?.data?.reminderId,
  //     //   }
  //     // };

  //     const actions = remoteMessage?.data?.isSnoozeable === 'true'
  //       ? [{
  //           title: 'Snooze',
  //           pressAction: { id: 'snooze' }
  //         }]
  //       : undefined;

  //     const notificationData = {
  //       id: remoteMessage?.data?.reminderId,
  //       title: remoteMessage.notification?.title,
  //       body: remoteMessage.notification?.body,
  //       android: {
  //         channelId: 'default',
  //         smallIcon: 'ic_launcher',
  //         sound: 'default',
  //         pressAction: {
  //           id: 'default',
  //           launchActivity: 'default'
  //         },
  //         ...(actions ? { actions } : {})
  //       },
  //       data: {
  //         reminderId: remoteMessage?.data?.reminderId,
  //       }
  //     };

  //     // console.log("Notificiation data ==>",notificationData)

  //     setNavigateTo("Notifications");
  //     // @ts-ignore
  //     setNotifyData(notificationData);
  //     setIsNotify(true);
  //     // @ts-ignore
  //     await notifee.displayNotification(notificationData);
  //     DeviceEventEmitter.emit('notificationReceived');
  //   }
  // }

  return (
    <NavigationContainer ref={navigationRef} onReady={() => BootSplash.hide({fade: true})}>
      <RootStack />

      {notifyData !== null ? (
        <ModalBottomSheet
          open={true}
          height={verticalScale(250)}
          onClose={()=>{
            setIsNotify(false)
            setNotifyData(null)
          }}
          title={notifyData?.title || 'New Notification'}>
            <NotificationSheet
              content={notifyData?.body || "You have recieved message tap to check notification."}
              isSnoozable={notifyData?.android?.actions && notifyData?.android?.actions[0]?.title === "Snooze"}
              onSnooze={async ()=>{
                await handleSnooze(notifyData)
                setIsNotify(false)
                setNotifyData(null)
              }}
              onCancel={() => {
                setIsNotify(false);
                setNotifyData(null);
              }}
              onPress={()=>{
                setIsNotify(false);
                setNotifyData(null);
                navigationRef.current.navigate(navigateTo)
              }}
            />
        </ModalBottomSheet>
      ) : null}
    </NavigationContainer>
  );
}
