import {StatusBar, StyleSheet} from 'react-native';
import React, {useEffect} from 'react';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import Navigation from './navigation';
import FlashMessage from 'react-native-flash-message';
import {configureGoogleSignIn} from './utils/SignInServices/googleSignInServices';

import {getApp} from '@react-native-firebase/app';
import {
  getCrashlytics,
  setCrashlyticsCollectionEnabled,
  log as crashlyticsLog,
} from '@react-native-firebase/crashlytics';
import CrashReporter from './utils/Crashlytics/CrashReporter';

const App = () => {
  // google sign in
  configureGoogleSignIn();
  const app = getApp();
  const crashlytics = getCrashlytics();

  useEffect(() => {
    setCrashlyticsCollectionEnabled(crashlytics, true);
    // crashlyticsLog(crashlytics, 'App mounted 1');
  }, []);

  // useEffect(() => {
  //   setTimeout(() => {
  //     crashlytics.crash();
  //   }, 10000);
  // }, []);

  return (
    <GestureHandlerRootView style={styles.container}>
      <SafeAreaProvider>
        <StatusBar
          barStyle="light-content"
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
