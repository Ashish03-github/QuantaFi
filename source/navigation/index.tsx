import * as React from 'react';
import {NavigationContainer} from '@react-navigation/native';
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
import {useRefreshToken} from '../hooks';
import {RootState} from '../redux/store';
import BillScreen from '../screens/BillScreen';
import AddBills from '../components/pages/Bills/AddBills';
import {IBills} from '../hooks/index.type';
import Savings from '../screens/Savings';
import {GoalDetails} from '../components/pages/Savings';
import AddDebt from '../components/pages/Debt/AddDebt';
import NotificationScreen from '../screens/NotificationScreen';
import HomeStack from './stacks/HomeStack';
import SavingsStack from './stacks/SavingsStack';
import DebtStack from './stacks/DebtStack';
import BillsStack from './stacks/BillsStack';
import ProfileStack from './stacks/ProfileStack';
import AuthStack from './stacks/AuthStack';
import BudgetStack from './stacks/BudgetStack';
import ExpensesStack from './stacks/ExpensesStack';
import ReportingStack from './stacks/ReportingStack';
import NotificationStack from './stacks/NotificationStack';

import BootSplash from 'react-native-bootsplash';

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
  Notifications?: undefined;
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
      screenOptions={{
        ...TransitionPresets.SlideFromRightIOS,
        headerShown: false,
      }}
      initialRouteName={'Start'}>
      {/* <Drawer.Screen name="Home" component={HomeScreen} />
      <Drawer.Screen name="Savings" component={Savings} />
      <Drawer.Screen name="AddDebt" component={AddDebt} />
      <Drawer.Screen name="Bills" component={BillScreen} />
      <Drawer.Screen name="AddBill" component={AddBills} />
      <Drawer.Screen name="Start" component={StartScreen} />
      <Drawer.Screen name="Login" component={LoginScreen} />
      <Drawer.Screen name='Reporting' component={Reporting} />
      <Drawer.Screen name="MyProfile" component={MyProfile} />
      <Drawer.Screen name="Debt" component={DebtManagement} />
      <Drawer.Screen name="Welcome" component={WelcomeScreen} />
      <Drawer.Screen name="Register" component={RegisterScreen} />
      <Drawer.Screen name="GoalDetails" component={GoalDetails} />
      <Drawer.Screen name="Expenses" component={ExpensesScreen} />
      <Drawer.Screen name="Budget" component={BudgetTrackingScreen} />
      <Drawer.Screen name="SetupBudget" component={SetupBudgetScreen} />
      <Drawer.Screen name="Notifications" component={NotificationScreen} />
      <Drawer.Screen name="ForgotPassword" component={ForgotPasswordScreen} /> */}

      <Drawer.Screen name="Home" component={HomeStack} />
      <Drawer.Screen name="Savings" component={SavingsStack} />
      <Drawer.Screen name="Debt" component={DebtStack} />
      <Drawer.Screen name="Bills" component={BillsStack} />
      <Drawer.Screen name="MyProfile" component={ProfileStack} />
      <Drawer.Screen name="Start" component={AuthStack} />
      <Drawer.Screen name="Budget" component={BudgetStack} />
      <Drawer.Screen name="Expenses" component={ExpensesStack} />
      <Drawer.Screen name="Reporting" component={ReportingStack} />
      <Drawer.Screen name="Notifications" component={NotificationStack} />
    </Drawer.Navigator>
  );
}

function RootStack() {
  const dispatch = useDispatch();
  const [dataLoading, setDataLoading] = React.useState<boolean>(false);

  const loginReducer = useSelector((state: RootState) => state.loginReducer);
  const {verifyingToken, verifyToken, isExpiredToken} = useRefreshToken();

  React.useEffect(() => {
    const getUserData = async () => {
      setDataLoading(true);
      const data = await retrieveUserData();

      if (data?.success) {
        // const data = await verifyToken(data.);
        const isExpired = isExpiredToken(data.accessToken);
        const newData = {...data, newUser: false};
        dispatch(fetchLoginSuccess(newData));

        // if (!isExpired) {
        //   const newData = {...data, newUser: false};
        //   dispatch(fetchLoginSuccess(newData));
        // } else {
        //   const respData = await verifyToken(data.refreshToken);
        //   if (respData.success) {
        //     const newData = {
        //       ...data,
        //       accessToken: respData.accessToken,
        //       refreshToken: respData.refreshToken,
        //       newUser: false,
        //     };
        //     dispatch(fetchLoginSuccess(newData));
        //   }
        // }
      }
      setDataLoading(false);
    };
    getUserData();
  }, [dispatch]);

  return (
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
  );
}

export default function App() {
  return (
    <NavigationContainer onReady={() => BootSplash.hide({fade: true})}>
      <RootStack />
    </NavigationContainer>
  );
}
