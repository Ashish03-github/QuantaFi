import {StatusBar, StyleSheet} from 'react-native';
import React, { useEffect } from 'react';

// import {useTheme} from './hooks';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import Navigation from './navigation';
import FlashMessage from 'react-native-flash-message';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { configureGoogleSignIn } from './utils/SignInServices/googleSignInServices';

const App = () => {

  // google sign in
  configureGoogleSignIn()
  // const {currentTheme} = useTheme();

  // const barStyle =
  //   currentTheme === 'default' ? 'dark-content' : 'light-content';

  // useEffect(()=>{
  //   AsyncStorage.clear()
  // },[])

  return (
    <GestureHandlerRootView style={styles.container}>
      <SafeAreaProvider>
        <StatusBar
          barStyle="light-content"
          // barStyle={barStyle}
          backgroundColor="rgba(0,0,0,0)"
          translucent
        />

        <Navigation />
        <FlashMessage position="top" />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
