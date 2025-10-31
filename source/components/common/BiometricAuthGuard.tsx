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
import {useDispatch} from 'react-redux';
import {useFingerprintRegistration} from '../../modules/Profile/hooks';
import {useTheme} from '../../hooks';
import {LockIcon} from '../../../assets/icons';
import {scale} from '../../theme/scale';
import CrashReporter from '../../utils/crashlytics/CrashReporter';
import {signOut} from '../../utils/helper';
import {logoutUser} from '../../redux/reducers/login/index.action';
import {resetLoggedInData} from '../../redux/reducers/user';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../theme/theme.type';

interface BiometricAuthGuardProps {
  children: React.ReactNode;
  isUserLoggedIn: boolean;
  dataLoading?: boolean;
}

const BiometricAuthGuard: React.FC<BiometricAuthGuardProps> = ({
  children,
  isUserLoggedIn,
  dataLoading = false,
}) => {
  const dispatch = useDispatch();
  const {Colors, Fonts, Layout} = useTheme();
  const {
    isFingerprintEnabled,
    isFaceEnabled,
    isAvailable,
    biometricType,
    authenticateWithBiometrics,
    isLoading: hookLoading,
    isAnyBiometricEnabled,
    getEnabledBiometricType,
  } = useFingerprintRegistration();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isChecking, setIsChecking] = useState(true);
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [enabledBiometricType, setEnabledBiometricType] = useState<
    'fingerprint' | 'face' | 'both' | null
  >(null);
  const [appState, setAppState] = useState<AppStateStatus>(
    AppState.currentState,
  );
  const appStateRef = useRef<AppStateStatus>(AppState.currentState);
  const hasAuthenticatedOnMount = useRef(false);
  const isAuthenticatingRef = useRef(false); // Prevent multiple simultaneous authentication attempts
  const isAppStartRef = useRef(true); // Track if this is the first mount (app start)
  const hasCheckedOnMountRef = useRef(false); // Track if we've attempted authentication on mount
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Fonts, Colors, Layout],
  );

  // Reset authentication state when user logs out or app restarts
  useEffect(() => {
    if (!isUserLoggedIn) {
      hasAuthenticatedOnMount.current = false;
      isAuthenticatingRef.current = false;
      hasCheckedOnMountRef.current = false;
      setIsAuthenticated(false);
      setIsChecking(false);
      setEnabledBiometricType(null);
    }
  }, [isUserLoggedIn]);

  // Reset authentication state on component mount (fresh app start)
  useEffect(() => {
    // On fresh mount, reset authentication state
    setIsAuthenticated(false);
    setIsChecking(true);
    hasAuthenticatedOnMount.current = false;
    hasCheckedOnMountRef.current = false;
    isAppStartRef.current = true;

    return () => {
      // On unmount, reset refs to ensure fresh state on next mount
      hasCheckedOnMountRef.current = false;
    };
  }, []); // Empty dependency array - only runs on mount/unmount

  // Check authentication status on mount and when user logs in
  useEffect(() => {
    let timer: NodeJS.Timeout | null = null;
    let isMounted = true;

    const checkAndAuthenticate = async () => {
      // Wait for data loading to complete
      if (dataLoading) {
        setIsChecking(true);
        return;
      }

      // If user is not logged in, no need for biometric auth
      if (!isUserLoggedIn) {
        setIsAuthenticated(true);
        setIsChecking(false);
        setEnabledBiometricType(null);
        hasAuthenticatedOnMount.current = false;
        isAuthenticatingRef.current = false;
        hasCheckedOnMountRef.current = false;
        isAppStartRef.current = false;
        return;
      }

      // Only check biometric for logged-in users
      // On fresh app start, ensure we always check authentication
      if (
        isUserLoggedIn &&
        !hasCheckedOnMountRef.current &&
        !isAuthenticatingRef.current &&
        !dataLoading
      ) {
        hasCheckedOnMountRef.current = true;
        hasAuthenticatedOnMount.current = false; // Reset to ensure we authenticate

        // Check which biometric is enabled in storage
        const enabledType = await getEnabledBiometricType();

        if (!isMounted) return;

        setEnabledBiometricType(enabledType);

        // If no biometric is enabled, allow access
        if (!enabledType) {
          setIsAuthenticated(true);
          setIsChecking(false);
          hasAuthenticatedOnMount.current = true;
          return;
        }

        // Reset authenticated state to ensure lock screen shows BEFORE authentication
        setIsAuthenticated(false);
        setIsChecking(false); // Set to false so lock screen shows immediately (not loading spinner)
        setIsAuthenticating(false);

        // Wait longer to ensure the lock screen modal is fully rendered and visible
        // This ensures the user sees the lock screen before the biometric prompt appears
        // Increased delay to 800ms to ensure modal is fully visible
        timer = setTimeout(() => {
          if (isMounted && !isAuthenticatingRef.current) {
            checkAuthentication();
          }
        }, 800);
      }
    };

    checkAndAuthenticate();

    return () => {
      isMounted = false;
      if (timer) {
        clearTimeout(timer);
      }
    };
  }, [isUserLoggedIn, dataLoading]);

  // Handle app state changes (foreground/background)
  useEffect(() => {
    // Only set up listener if user is logged in
    if (!isUserLoggedIn || dataLoading) {
      return;
    }

    const subscription = AppState.addEventListener('change', nextAppState => {
      // App came to foreground and biometric is enabled
      // Only re-authenticate if user is logged in
      if (
        appStateRef.current.match(/inactive|background/) &&
        nextAppState === 'active' &&
        isUserLoggedIn &&
        !dataLoading &&
        enabledBiometricType &&
        isAuthenticated &&
        !isAuthenticatingRef.current
      ) {
        // Re-authenticate when app comes to foreground
        setIsAuthenticated(false);
        // Small delay before re-authenticating to ensure app state is stable
        setTimeout(() => {
          if (!isAuthenticatingRef.current) {
            checkAuthentication();
          }
        }, 200);
      }
      appStateRef.current = nextAppState;
      setAppState(nextAppState);
    });

    return () => {
      subscription.remove();
    };
  }, [isUserLoggedIn, isAuthenticated, enabledBiometricType, dataLoading]);

  const checkAuthentication = async () => {
    // Prevent multiple simultaneous authentication attempts
    if (isAuthenticatingRef.current) {
      return;
    }

    try {
      isAuthenticatingRef.current = true;
      setIsChecking(true);
      setIsAuthenticating(true);

      // Check which biometric is enabled from storage
      const enabledType = await getEnabledBiometricType();
      setEnabledBiometricType(enabledType);

      CrashReporter.logEvent('Checking biometric authentication', {
        fingerprintEnabled: isFingerprintEnabled,
        faceEnabled: isFaceEnabled,
        enabledTypeFromStorage: enabledType,
        isAvailable,
      });

      // If no biometric is enabled in storage, allow access
      // Note: We let authenticateWithBiometrics() check availability, not the hook
      if (!enabledType) {
        setIsAuthenticated(true);
        setIsChecking(false);
        setIsAuthenticating(false);
        isAuthenticatingRef.current = false;
        hasAuthenticatedOnMount.current = true;
        return;
      }

      // Ensure lock screen is visible with longer delay
      // This gives React Native time to render the modal fully
      await new Promise(resolve => setTimeout(resolve, 300));

      // Authenticate with biometrics - this will show the system biometric prompt
      // authenticateWithBiometrics() will check availability internally
      const authenticated = await authenticateWithBiometrics();
      setIsAuthenticated(authenticated);
      isAuthenticatingRef.current = false;

      // If authentication failed, user can retry (don't allow access yet)
      if (!authenticated) {
        setIsAuthenticating(false);
        setIsChecking(false);
        // Keep isAuthenticated as false so lock screen stays visible
      } else {
        // Authentication succeeded - mark as authenticated on mount
        hasAuthenticatedOnMount.current = true;
        setIsAuthenticating(false);
        setIsChecking(false);
        // isAuthenticated is already set to true above
      }
    } catch (error: any) {
      console.error('Error checking authentication:', error);
      isAuthenticatingRef.current = false;
      CrashReporter.reportScreenError(error, {
        screen: 'BiometricAuthGuard',
        reason: 'Failed to check authentication',
      });
      // On error, don't allow access immediately - let user retry
      setIsAuthenticating(false);
      setIsChecking(false);
    }
  };

  const handleRetry = () => {
    // Reset state and retry authentication
    if (isAuthenticatingRef.current) {
      return; // Already authenticating
    }
    setIsAuthenticated(false);
    setIsChecking(true);
    isAuthenticatingRef.current = false; // Reset flag before retry
    checkAuthentication();
  };

  const handleFallbackToLogin = async () => {
    try {
      // Log out user and navigate to login screen
      await signOut();
      dispatch(logoutUser());
      dispatch(resetLoggedInData());
    } catch (error: any) {
      console.error('Error during fallback logout:', error);
      CrashReporter.reportScreenError(error, {
        screen: 'BiometricAuthGuard',
        reason: 'Failed to logout via fallback',
      });
    }
  };

  // Don't show lock screen if:
  // - User is not logged in
  // - Data is still loading (show loading spinner)
  // - No biometric is enabled (null after checking) and we've checked
  // - Already authenticated
  if (!isUserLoggedIn) {
    // If user is not logged in, allow access immediately
    return <>{children}</>;
  }

  // Show loading state only while data is loading (initial app start)
  // Once data is loaded, we proceed to check biometrics
  if (dataLoading) {
    return (
      <Modal visible={true} transparent={false} animationType="fade">
        <View
          style={[
            styles.modalContainer,
            {justifyContent: 'center', alignItems: 'center'},
          ]}>
          <ActivityIndicator
            size="large"
            color={Colors.primaryColor || '#88E1FA'}
          />
        </View>
      </Modal>
    );
  }

  // If we've checked and no biometric is enabled, allow access
  // OR if user is already authenticated, allow access
  if (
    (hasCheckedOnMountRef.current && enabledBiometricType === null) ||
    isAuthenticated
  ) {
    return <>{children}</>;
  }

  // At this point:
  // - User is logged in
  // - Data has loaded
  // - Biometric is enabled (or we're checking)
  // - User is not authenticated
  // Show lock screen (it will handle showing loading state or retry button)

  // console.log(
  //   '[BiometricAuthGuard] Showing lock screen - checked:',
  //   hasCheckedOnMountRef.current,
  //   'enabledType:',
  //   enabledBiometricType,
  //   'authenticated:',
  //   isAuthenticated,
  //   'checking:',
  //   isChecking,
  //   'authenticating:',
  //   isAuthenticating,
  // );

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
                : enabledBiometricType === 'both'
                ? 'Please authenticate using fingerprint or Face ID to access QuantaFI'
                : enabledBiometricType === 'fingerprint'
                ? 'Please touch the fingerprint sensor to access QuantaFI'
                : enabledBiometricType === 'face'
                ? 'Please use Face ID to access QuantaFI'
                : 'Please authenticate to access QuantaFI'}
            </Text>
            {isChecking || isAuthenticating ? (
              <>
                <ActivityIndicator
                  size="large"
                  color={Colors.primaryColor || '#88E1FA'}
                />
                <Text style={styles.loadingText}>
                  Waiting for authentication...
                </Text>
              </>
            ) : (
              <>
                <TouchableOpacity
                  style={styles.retryButton}
                  onPress={handleRetry}
                  activeOpacity={0.8}>
                  <Text style={styles.retryButtonText}>Try Again</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.fallbackButton}
                  onPress={handleFallbackToLogin}
                  activeOpacity={0.8}>
                  <Text style={styles.fallbackButtonText}>
                    Trouble with Face ID or fingerprint? Log in manually.
                  </Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </View>
      </Modal>
      {isAuthenticated && children}
    </>
  );
};

// Define styles before conditional returns
const stylesFn = (
  Colors: ThemeColors,
  Fonts: ThemeFonts,
  Layout: ThemeLayout,
) =>
  StyleSheet.create({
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
      ...Fonts.sz18,
      color: Colors.white,
      marginBottom: scale(10),
      textAlign: 'center',
    },
    message: {
      ...Fonts.font500,
      ...Fonts.sz12,
      color: Colors.lightGrey || '#88E1FA',
      textAlign: 'center',
      marginBottom: scale(30),
      paddingHorizontal: scale(20),
      // lineHeight: scale(20),
    },
    retryButton: {
      backgroundColor: Colors.primaryColor || '#88E1FA',
      paddingVertical: scale(10),
      paddingHorizontal: scale(60),
      borderRadius: scale(60),
      // marginTop: scale(20),
      minWidth: scale(150),
      alignItems: 'center',
    },
    retryButtonText: {
      ...Fonts.font600,
      ...Fonts.sz12,
      color: Colors.black,
    },
    fallbackButton: {
      marginTop: scale(15),
      paddingVertical: scale(12),
      paddingHorizontal: scale(30),
      minWidth: scale(150),
      alignItems: 'center',
    },
    fallbackButtonText: {
      ...Fonts.font500,
      ...Fonts.sz10,
      color: Colors.primaryColor,
      textDecorationLine: 'underline',
    },
    loadingText: {
      ...Fonts.font500,
      ...Fonts.sz10,
      color: Colors.lightGrey || '#88E1FA',
      marginTop: scale(15),
    },
  });

export default BiometricAuthGuard;
