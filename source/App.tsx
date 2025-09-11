import {StatusBar, StyleSheet} from 'react-native';
import React, {useEffect} from 'react';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import Navigation from './navigation';
import FlashMessage from 'react-native-flash-message';
import {configureGoogleSignIn} from './utils/SignInServices/googleSignInServices';
import CrashReporter from './utils/Crashlytics/CrashReporter';
import MobileAds from 'react-native-google-mobile-ads';

const App = () => {
  // google sign in
  configureGoogleSignIn();

  React.useEffect(() => {
    MobileAds()
      .initialize()
      .then(adapterStatuses => {
        console.log('ADAPTER STATUS =>', adapterStatuses);
      });
    CrashReporter.setupGlobalHandler();
  }, []);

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
