import { Platform } from "react-native";
import auth from '@react-native-firebase/auth';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import appleAuth from "@invertase/react-native-apple-authentication";

export const getPastYearMonthRange = () => {
    const monthNames = [
      "January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December"
    ];

    const colors = ['#006D32', '#B84B38', '#002C38']
  
    const result = [];
    let index = 0;
    const currentDate = new Date();
    const startDate = new Date(currentDate.getFullYear() - 1, currentDate.getMonth(), 1);

  
    while (
      startDate.getFullYear() < currentDate.getFullYear() ||
      (startDate.getFullYear() === currentDate.getFullYear() && startDate.getMonth() <= currentDate.getMonth())
    ) {
      if ( index > 2 ) index = 0
      result.push({
        totalBudget: 0, 
        totalExpenses: 0,
        month: ` ${monthNames[startDate.getMonth()]} ${startDate.getFullYear().toString()}`,
        color : colors[index]
      });
      startDate.setMonth(startDate.getMonth() + 1);
      index ++ 
    }
  
    return result
}

export const isPlatformIos = () =>{
  return Platform.OS === "ios" ? true : false
}

export async function signOut() {
  try {
    // Firebase sign-out
    const currentUser = auth().currentUser;
    if (currentUser) {
      await auth().signOut();
    }
    
    const isSignedInWithGoogle = GoogleSignin.hasPreviousSignIn();
    if (isSignedInWithGoogle) {
      try {
        await GoogleSignin.revokeAccess();
        console.log('Google access revoked');
      } catch (revokeError) {
        console.warn('Google revokeAccess error:', revokeError);
      }

      try {
        await GoogleSignin.signOut();
        console.log('Google sign-out successful');
      } catch (signOutError) {
        console.error('Google signOut error:', signOutError);
        throw signOutError;
      }
    }

    try {
      await appleAuth.performRequest({
        requestedOperation: appleAuth.Operation.LOGOUT,
      });
      console.log('Apple sign-out attempted');
    } catch (appleError) {
      console.warn('Apple sign-out not supported or failed:', appleError);
    }

  } catch (error) {
    console.error('Error during full sign-out:', error);
    throw error; // Let UI react (e.g., navigate to login)
  }
}
