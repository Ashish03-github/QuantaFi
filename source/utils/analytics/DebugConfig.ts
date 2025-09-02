import analytics from '@react-native-firebase/analytics';
import { Platform } from 'react-native';

/**
 * Debug configuration utility for Firebase Analytics
 * This helps manage debug mode and provides debugging tools
 */
export class AnalyticsDebugConfig {
  private static instance: AnalyticsDebugConfig;
  private isDebugMode: boolean = false;

  private constructor() {}

  static getInstance(): AnalyticsDebugConfig {
    if (!AnalyticsDebugConfig.instance) {
      AnalyticsDebugConfig.instance = new AnalyticsDebugConfig();
    }
    return AnalyticsDebugConfig.instance;
  }

  /**
   * Enable debug mode for Firebase Analytics
   * This will show events in the Firebase Console in real-time
   */
  async enableDebugMode(): Promise<void> {
    try {
      this.isDebugMode = true;
      
      // Enable analytics collection
      await analytics().setAnalyticsCollectionEnabled(true);
      
      // For Android, you can also use adb commands to enable debug mode
      if (Platform.OS === 'android') {
        console.log('🔥 Analytics Debug Mode Enabled for Android');
        console.log('📱 To see events in real-time, run this command in terminal:');
        console.log('   adb shell setprop debug.firebase.analytics.app com.yourapp.package');
        console.log('   adb shell setprop debug.firebase.analytics.app com.quantafi.app');
        console.log('📊 Events will appear in Firebase Console within 24 hours');
        console.log('🔍 Check console logs for detailed event information');
      }
      
      // For iOS, debug mode is automatically enabled in development
      if (Platform.OS === 'ios') {
        console.log('🔥 Analytics Debug Mode Enabled for iOS');
        console.log('📱 Debug mode is automatically enabled in development builds');
        console.log('📊 Events will appear in Firebase Console within 24 hours');
        console.log('🔍 Check console logs for detailed event information');
      }
      
      console.log('✅ Firebase Analytics Debug Mode Enabled');
    } catch (error) {
      console.error('Failed to enable debug mode:', error);
    }
  }

  /**
   * Disable debug mode
   */
  async disableDebugMode(): Promise<void> {
    try {
      this.isDebugMode = false;
      console.log('🔇 Firebase Analytics Debug Mode Disabled');
    } catch (error) {
      console.error('Failed to disable debug mode:', error);
    }
  }

  /**
   * Get current debug mode status
   */
  getDebugMode(): boolean {
    return this.isDebugMode;
  }

  /**
   * Log debug information about an event
   * This provides detailed logging for debugging purposes
   */
  logDebugEvent(eventName: string, parameters?: Record<string, any>): void {
    if (!this.isDebugMode) return;

    const debugInfo = {
      event_name: eventName,
      parameters: parameters || {},
      timestamp: new Date().toISOString(),
      platform: Platform.OS,
      debug_mode: true,
      firebase_analytics: 'enabled'
    };

    console.log('🔥 Analytics Debug Event:', debugInfo);
    
    // Also log to Firebase Analytics for testing
    analytics().logEvent(eventName, parameters || {}).catch(error => {
      console.warn('Failed to log debug event to Firebase:', error);
    });
  }

  /**
   * Test analytics configuration
   * This helps verify that Firebase Analytics is working correctly
   */
  async testAnalytics(): Promise<void> {
    try {
      console.log('🧪 Testing Firebase Analytics Configuration...');
      
      // Test basic analytics functionality
      await analytics().logEvent('analytics_test', {
        test_timestamp: new Date().toISOString(),
        test_platform: Platform.OS,
        test_debug_mode: this.isDebugMode
      });
      
      console.log('✅ Analytics test event logged successfully');
      console.log('📊 Check Firebase Console for test event');
      
    } catch (error) {
      console.error('❌ Analytics test failed:', error);
    }
  }

  /**
   * Get analytics configuration info
   */
  async getAnalyticsInfo(): Promise<void> {
    try {
      console.log('📊 Firebase Analytics Configuration Info:');
      console.log(`   Platform: ${Platform.OS}`);
      console.log(`   Debug Mode: ${this.isDebugMode}`);
      console.log(`   Collection Enabled: true`); // Analytics collection is enabled by default
      console.log(`   App Instance ID: ${await analytics().getAppInstanceId()}`);
    } catch (error) {
      console.error('Failed to get analytics info:', error);
    }
  }
}

export default AnalyticsDebugConfig;
