import {StatusBar, StyleSheet, Platform} from 'react-native';
import React, {useEffect} from 'react';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import Navigation from './navigation';
import FlashMessage from 'react-native-flash-message';
import {configureGoogleSignIn} from './utils/signInServices/googleSignInServices';
import CrashReporter from './utils/crashlytics/CrashReporter';
import mobileAds from 'react-native-google-mobile-ads';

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
        const initializationStatus = await mobileAds().initialize();
        
        // Log initialization status (useful for debugging release builds)
        console.log('Google Mobile Ads initialized successfully', {
          isDev: __DEV__,
          platform: Platform.OS,
          adapterStatuses: initializationStatus.adapterStatuses,
        });

        // Request configuration for better ad serving
        await mobileAds().setRequestConfiguration({
          // Enable test mode only in development
          testDeviceIds: __DEV__ ? ['EMULATOR'] : [],
        });
      } catch (error) {
        // Always log errors, even in production, for debugging
        console.error('Failed to initialize Google Mobile Ads:', {
          error: error instanceof Error ? error.message : String(error),
          platform: Platform.OS,
          isDev: __DEV__,
        });
      }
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
