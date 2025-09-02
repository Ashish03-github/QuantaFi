import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  Platform,
} from 'react-native';
import { LoginAnalytics, AnalyticsDebugConfig } from './index';

/**
 * Analytics Debug Panel Component
 * This component provides a UI for testing and controlling analytics debug mode
 * You can add this to your development screens for testing analytics
 */
export const AnalyticsDebugPanel: React.FC = () => {
  const [isDebugMode, setIsDebugMode] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check initial debug mode status
    checkDebugMode();
  }, []);

  const checkDebugMode = () => {
    const debugConfig = AnalyticsDebugConfig.getInstance();
    setIsDebugMode(debugConfig.getDebugMode());
  };

  const toggleDebugMode = async () => {
    try {
      if (isDebugMode) {
        await LoginAnalytics.disableDebugMode();
        setIsDebugMode(false);
        Alert.alert('Debug Mode Disabled', 'Analytics debug mode has been disabled');
      } else {
        await LoginAnalytics.enableDebugMode();
        setIsDebugMode(true);
        Alert.alert('Debug Mode Enabled', 'Analytics debug mode has been enabled');
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to toggle debug mode');
    }
  };

  const testAnalytics = async () => {
    try {
      await LoginAnalytics.testAnalytics();
      Alert.alert('Test Complete', 'Analytics test event has been sent. Check console logs.');
    } catch (error) {
      Alert.alert('Test Failed', 'Analytics test failed. Check console logs for details.');
    }
  };

  const getAnalyticsInfo = async () => {
    try {
      await LoginAnalytics.getAnalyticsInfo();
    } catch (error) {
      Alert.alert('Error', 'Failed to get analytics info');
    }
  };

  const testLoginEvents = async () => {
    try {
      // Test various login events
      await LoginAnalytics.trackLoginAttempt('email');
      await LoginAnalytics.trackValidationFailure('email', 'test_validation');
      await LoginAnalytics.trackLoginFailure('email', 'test_failure', { test: true });
      
      Alert.alert('Test Complete', 'Login analytics test events have been sent. Check console logs.');
    } catch (error) {
      Alert.alert('Test Failed', 'Login analytics test failed. Check console logs for details.');
    }
  };

  const toggleVisibility = () => {
    setIsVisible(!isVisible);
  };

  if (!isVisible) {
    return (
      <TouchableOpacity style={styles.floatingButton} onPress={toggleVisibility}>
        <Text style={styles.floatingButtonText}>🔍</Text>
      </TouchableOpacity>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Analytics Debug Panel</Text>
        <TouchableOpacity style={styles.closeButton} onPress={toggleVisibility}>
          <Text style={styles.closeButtonText}>✕</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Debug Mode</Text>
          <View style={styles.statusRow}>
            <Text style={styles.statusLabel}>Status:</Text>
            <Text style={[styles.statusValue, { color: isDebugMode ? '#4CAF50' : '#F44336' }]}>
              {isDebugMode ? 'ENABLED' : 'DISABLED'}
            </Text>
          </View>
          <TouchableOpacity style={styles.button} onPress={toggleDebugMode}>
            <Text style={styles.buttonText}>
              {isDebugMode ? 'Disable Debug Mode' : 'Enable Debug Mode'}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Testing</Text>
          <TouchableOpacity style={styles.button} onPress={testAnalytics}>
            <Text style={styles.buttonText}>Test Analytics</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={testLoginEvents}>
            <Text style={styles.buttonText}>Test Login Events</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={getAnalyticsInfo}>
            <Text style={styles.buttonText}>Get Analytics Info</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Instructions</Text>
          <Text style={styles.instructionText}>
            🔥 Debug Mode: When enabled, you'll see detailed analytics logs in the console
          </Text>
          <Text style={styles.instructionText}>
            📊 Firebase Console: Events will appear in your Firebase Analytics dashboard
          </Text>
          <Text style={styles.instructionText}>
            📱 Real-time: Use ADB commands for Android to see events in real-time
          </Text>
          <Text style={styles.instructionText}>
            🧪 Testing: Use the test buttons to verify analytics are working
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Platform Info</Text>
          <Text style={styles.infoText}>Platform: {Platform.OS}</Text>
          <Text style={styles.infoText}>Development: {__DEV__ ? 'Yes' : 'No'}</Text>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 100,
    right: 20,
    width: 300,
    maxHeight: 500,
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#333',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  closeButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#333',
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  content: {
    padding: 16,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 12,
  },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  statusLabel: {
    fontSize: 14,
    color: '#ccc',
  },
  statusValue: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: '600',
  },
  instructionText: {
    fontSize: 12,
    color: '#ccc',
    marginBottom: 8,
    lineHeight: 16,
  },
  infoText: {
    fontSize: 12,
    color: '#ccc',
    marginBottom: 4,
  },
  floatingButton: {
    position: 'absolute',
    top: 100,
    right: 20,
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  floatingButtonText: {
    fontSize: 20,
    color: '#fff',
  },
});

export default AnalyticsDebugPanel;
