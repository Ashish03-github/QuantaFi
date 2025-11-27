import { Platform } from 'react-native';
import auth from '@react-native-firebase/auth';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import appleAuth from '@invertase/react-native-apple-authentication';
import AsyncStorage from '@react-native-async-storage/async-storage';
import RNRestart from 'react-native-restart';
import CrashReporter from './crashlytics/CrashReporter';
import { NavigationState } from '@react-navigation/native';


export const getPastYearMonthRange = () => {
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ];

  const colors = ['#006D32', '#B84B38', '#002C38'];

  const result = [];
  let index = 0;
  const currentDate = new Date();
  const startDate = new Date(currentDate.getFullYear() - 1, currentDate.getMonth(), 1);


  while (
    startDate.getFullYear() < currentDate.getFullYear() ||
    (startDate.getFullYear() === currentDate.getFullYear() && startDate.getMonth() <= currentDate.getMonth())
  ) {
    if (index > 2) { index = 0; }
    result.push({
      totalBudget: 0,
      totalExpenses: 0,
      month: ` ${monthNames[startDate.getMonth()]} ${startDate.getFullYear().toString()}`,
      color: colors[index],
    });
    startDate.setMonth(startDate.getMonth() + 1);
    index++;
  }

  return result;
};

export const isPlatformIos = () => {
  return Platform.OS === 'ios' ? true : false;
};

export const getActiveRoute = (state: NavigationState | undefined): any => {
  if (!state) { return null; }
  const route = state.routes[state.index || 0];

  if (route.state) {
    return getActiveRoute(route.state as NavigationState);
  }
  return route;
};

export const trackScreenForCrash = (state: Readonly<NavigationState> | undefined) => {
  const currentRoute = getActiveRoute(state);
  if (currentRoute) {
    CrashReporter.setScreen(`Screen Opened - ${currentRoute.name}`);
  }
};
export const trackUserForCrash = (user?: { id?: string; email?: string }) => {
  if (user?.id) {
    CrashReporter.setUser(
      user.id,
      user.email ?? 'No email provided'
    );
  } else {
    CrashReporter.clearUser();
  }
};

export const getFirstAndLastName = (fullName: string): { firstName: string; lastName: string } => {
  if (!fullName) { return { firstName: 'Guest', lastName: '' }; }
  const nameParts = fullName.trim().split(/\s+/);

  if (nameParts.length === 1) {
    return { firstName: nameParts[0], lastName: '' };
  }

  return {
    firstName: nameParts[0],
    lastName: nameParts.slice(1).join(' '),
  };
};
export async function signOut() {
  try {
    // Clear Crashlytics
    CrashReporter.clearUser();

    // Step 1: Firebase sign out
    const currentUser = auth().currentUser;
    if (currentUser) {
      await auth().signOut();
    }

    // Step 2: Get login provider
    const provider = await AsyncStorage.getItem('loginProvider');
    // console.log('Auth Provider =>', provider);

    // Step 3: Revoke Google Access
    if (provider === 'google') {
      try {
        const hasSignedInBefore = GoogleSignin.hasPreviousSignIn();
        if (hasSignedInBefore) {
          await GoogleSignin.revokeAccess();
          await GoogleSignin.signOut();
        }
        console.log('Google Sign-Out Complete');
      } catch (error) {
        console.warn('Google sign-out error:', error);
      }
    }

    // Step 4: Apple Sign-Out (limited support)
    if (provider === 'apple') {
      try {
        // await appleAuth.performRequest({
        //   requestedOperation: appleAuth.Operation.LOGOUT,
        // });
        console.log('Apple Sign-Out attempted');
      } catch (error) {
        console.warn('⚠️ Apple sign-out may not be supported:', error);
      }
    }

    // Step 5: Clear all AsyncStorage
    await AsyncStorage.clear();
    console.log('AsyncStorage cleared');

    // Step 6: Restart the app
    RNRestart.restart();

  } catch (error) {
    console.error('Error during full sign-out:', error);
    throw error;
  }
}
