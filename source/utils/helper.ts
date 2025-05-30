import { Platform } from "react-native";
import auth from '@react-native-firebase/auth';
import { GoogleSignin } from '@react-native-google-signin/google-signin';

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
    //await auth().signOut();
    //console.log('Firebase sign-out successful');

    // Check if user is signed in with Google
    const isSignedIn = GoogleSignin.hasPreviousSignIn();
    if (isSignedIn) {
      try {
        // Optional: revoke token
        await GoogleSignin.revokeAccess();
        //console.log('Google access revoked');
      } catch (revokeError) {
        console.warn('Google revokeAccess error:', revokeError); // Non-blocking
      }

      try {
        // Clear cached Google account
        await GoogleSignin.signOut();
        //console.log('Google sign-out successful');
      } catch (signOutError) {
        console.error('Google signOut error:', signOutError);
        throw signOutError; // propagate to outer catch if needed
      }
    }
  } catch (error) {
    console.error('Error during full sign-out:', error);
    throw error; // So the UI (Drawer) can react accordingly
  }
}
