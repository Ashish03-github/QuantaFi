import {StatusBar, StyleSheet, Platform} from 'react-native';
import React, {useEffect} from 'react';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import Navigation from './navigation';
import FlashMessage from 'react-native-flash-message';
import {configureGoogleSignIn} from './utils/signInServices/googleSignInServices';
import CrashReporter from './utils/crashlytics/CrashReporter';
import mobileAds, {AdapterStatus} from 'react-native-google-mobile-ads';

const App = () => {
  // google sign in
  configureGoogleSignIn();

  React.useEffect(() => {
    CrashReporter.setupGlobalHandler();
  }, []);

  // Initialize Google Mobile Ads
  React.useEffect(() => {
    const initializeAds = async () => {
      try {
        const initializationStatus: AdapterStatus[] =
          await mobileAds().initialize();
      } catch (error) {}
    };
    initializeAds();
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
