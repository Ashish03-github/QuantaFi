import React, {useEffect, useState, useRef} from 'react';
import {
  View,
  Text,
  Modal,
  AppState,
  AppStateStatus,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import {useFingerprintRegistration} from '../../modules/Profile/hooks';
import {useTheme} from '../../hooks';
import {LockIcon} from '../../../assets/icons';
import {scale} from '../../theme/scale';
import CrashReporter from '../../utils/crashlytics/CrashReporter';

interface BiometricAuthGuardProps {
  children: React.ReactNode;
  isUserLoggedIn: boolean;
}

const BiometricAuthGuard: React.FC<BiometricAuthGuardProps> = ({
  children,
  isUserLoggedIn,
}) => {
  const {Colors, Fonts} = useTheme();
  const {
    isFingerprintEnabled,
    isFaceEnabled,
    isAvailable,
    biometricType,
    authenticateWithBiometrics,
    isLoading: hookLoading,
    isAnyBiometricEnabled,
  } = useFingerprintRegistration();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isChecking, setIsChecking] = useState(true);
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [appState, setAppState] = useState<AppStateStatus>(
    AppState.currentState,
  );
  const appStateRef = useRef<AppStateStatus>(AppState.currentState);
  const hasAuthenticatedOnMount = useRef(false);

  // Check authentication status on mount and when user logs in
  useEffect(() => {
    if (isUserLoggedIn && !hasAuthenticatedOnMount.current) {
      hasAuthenticatedOnMount.current = true;
      // Small delay to ensure app is fully loaded
      const timer = setTimeout(() => {
        checkAuthentication();
      }, 300);
      return () => clearTimeout(timer);
    } else if (!isUserLoggedIn) {
      // User not logged in, no need for biometric auth
      setIsAuthenticated(true);
      setIsChecking(false);
      hasAuthenticatedOnMount.current = false;
    }
  }, [isUserLoggedIn]);

  // Handle app state changes (foreground/background)
  useEffect(() => {
    const subscription = AppState.addEventListener('change', nextAppState => {
      // App came to foreground and biometric is enabled
      if (
        appStateRef.current.match(/inactive|background/) &&
        nextAppState === 'active' &&
        isUserLoggedIn &&
        isAnyBiometricEnabled() &&
        isAuthenticated
      ) {
        // Re-authenticate when app comes to foreground
        setIsAuthenticated(false);
        // Small delay before re-authenticating to ensure app state is stable
        setTimeout(() => {
          checkAuthentication();
        }, 200);
      }
      appStateRef.current = nextAppState;
      setAppState(nextAppState);
    });

    return () => {
      subscription.remove();
    };
  }, [isUserLoggedIn, isAuthenticated]);

  const checkAuthentication = async () => {
    try {
      setIsChecking(true);
      setIsAuthenticating(true);
      const biometricEnabled = isAnyBiometricEnabled();
      CrashReporter.logEvent('Checking biometric authentication', {
        fingerprintEnabled: isFingerprintEnabled,
        faceEnabled: isFaceEnabled,
        biometricEnabled,
      });

      // If biometric is not enabled or not available, allow access
      if (!biometricEnabled || !isAvailable) {
        setIsAuthenticated(true);
        setIsChecking(false);
        setIsAuthenticating(false);
        return;
      }

      // Authenticate with biometrics
      const authenticated = await authenticateWithBiometrics();
      setIsAuthenticated(authenticated);
    } catch (error: any) {
      console.error('Error checking authentication:', error);
      CrashReporter.reportScreenError(error, {
        screen: 'BiometricAuthGuard',
        reason: 'Failed to check authentication',
      });
      // On error, allow access after a delay (graceful degradation)
      setTimeout(() => {
        setIsAuthenticated(true);
        setIsChecking(false);
        setIsAuthenticating(false);
      }, 1000);
    } finally {
      setIsAuthenticating(false);
      setIsChecking(false);
    }
  };

  const handleRetry = () => {
    // Reset state and retry authentication
    setIsAuthenticated(false);
    setIsChecking(true);
    checkAuthentication();
  };

  // Don't show lock screen if:
  // - User is not logged in
  // - Biometric is not enabled (fingerprint or face)
  // - Already authenticated
  if (!isUserLoggedIn || !isAnyBiometricEnabled() || isAuthenticated) {
    return <>{children}</>;
  }

  const styles = StyleSheet.create({
    modalContainer: {
      flex: 1,
      backgroundColor: Colors.backgroundColor || '#002C38',
      justifyContent: 'center',
      alignItems: 'center',
      padding: scale(20),
    },
    contentContainer: {
      alignItems: 'center',
      justifyContent: 'center',
      width: '100%',
    },
    iconContainer: {
      marginBottom: scale(20),
      backgroundColor: Colors.backgroundColor2 || 'rgba(136, 225, 250, 0.1)',
      borderRadius: scale(50),
      width: scale(100),
      height: scale(100),
      justifyContent: 'center',
      alignItems: 'center',
    },
    title: {
      ...Fonts.font600,
      ...Fonts.sz22,
      color: Colors.white,
      marginBottom: scale(10),
      textAlign: 'center',
    },
    message: {
      ...Fonts.font500,
      ...Fonts.sz14,
      color: Colors.lightGrey || '#88E1FA',
      textAlign: 'center',
      marginBottom: scale(30),
      paddingHorizontal: scale(20),
      lineHeight: scale(20),
    },
    retryButton: {
      backgroundColor: Colors.primaryColor || '#88E1FA',
      paddingVertical: scale(14),
      paddingHorizontal: scale(40),
      borderRadius: scale(25),
      marginTop: scale(20),
      minWidth: scale(150),
      alignItems: 'center',
    },
    retryButtonText: {
      ...Fonts.font600,
      ...Fonts.sz16,
      color: Colors.black,
    },
    loadingText: {
      ...Fonts.font500,
      ...Fonts.sz14,
      color: Colors.lightGrey || '#88E1FA',
      marginTop: scale(15),
    },
  });

  return (
    <>
      <Modal
        visible={!isAuthenticated}
        transparent={false}
        animationType="fade"
        onRequestClose={() => {}} // Prevent closing on Android back button
      >
        <View style={styles.modalContainer}>
          <View style={styles.contentContainer}>
            <View style={styles.iconContainer}>
              <LockIcon
                color={Colors.primaryColor || '#88E1FA'}
                width={50}
                height={50}
              />
            </View>
            <Text style={styles.title}>Authentication Required</Text>
            <Text style={styles.message}>
              {isChecking || isAuthenticating
                ? 'Please authenticate to access QuantaFI'
                : `Please authenticate using ${biometricType === 'FaceID' || biometricType === 'Face' 
                    ? 'Face ID' 
                    : biometricType === 'TouchID' || biometricType === 'Fingerprint'
                    ? 'Fingerprint'
                    : 'your biometric'} to access QuantaFI`}
            </Text>
            {isChecking || isAuthenticating ? (
              <>
                <ActivityIndicator
                  size="large"
                  color={Colors.primaryColor || '#88E1FA'}
                />
                <Text style={styles.loadingText}>Waiting for authentication...</Text>
              </>
            ) : (
              <TouchableOpacity
                style={styles.retryButton}
                onPress={handleRetry}
                activeOpacity={0.8}>
                <Text style={styles.retryButtonText}>Try Again</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </Modal>
      {isAuthenticated && children}
    </>
  );
};

export default BiometricAuthGuard;

