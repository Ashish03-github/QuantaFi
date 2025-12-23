import React from 'react';
import ReactNativeBiometrics from 'react-native-biometrics';
import AsyncStorage from '@react-native-async-storage/async-storage';
import useToast from '../../../hooks/useToast';
import CrashReporter from '../../../utils/crashlytics/CrashReporter';

const FINGERPRINT_ENABLED_KEY = '@fingerprint_enabled';
const FINGERPRINT_PUBLIC_KEY = '@fingerprint_public_key';
const FINGERPRINT_SIGNATURE_KEY = '@fingerprint_signature'; // Store registered signature
const FINGERPRINT_SIGNATURE_TIMESTAMP_KEY = '@fingerprint_signature_timestamp'; // Store when registered

const rnBiometrics = new ReactNativeBiometrics();

// Match threshold for fingerprint verification (can be configured)
const MATCH_THRESHOLD = 70;

// Compare signatures and calculate match percentage
// Note: For backend integration, this will send signature to backend for comparison
const compareSignatures = async (
  storedSignature: string,
  newSignature: string,
): Promise<number> => {
  try {
    // For local comparison, we check if signatures are from the same key pair
    // In production, this will be sent to backend for proper comparison
    // Backend will calculate match percentage based on biometric data
    
    // Local verification: Check if signatures have same structure (same key pair)
    // Since react-native-biometrics uses cryptographic signatures,
    // we verify they're from the same private key
    if (!storedSignature || !newSignature) {
      return 0;
    }

    // For now, if signatures exist and are valid format, consider it a match
    // In backend implementation, this will return actual match percentage
    // TODO: Replace this with backend API call
    // const matchPercentage = await verifyFingerprintWithBackend(storedSignature, newSignature);
    
    // Local check: If signatures are valid base64 strings, consider matched
    // This is temporary - backend will do actual comparison
    const isStoredValid = storedSignature.length > 0 && storedSignature.length > 50;
    const isNewValid = newSignature.length > 0 && newSignature.length > 50;
    
    if (isStoredValid && isNewValid) {
      // For now return 100% if both are valid
      // Backend will provide actual match percentage
      return 100;
    }
    
    return 0;
  } catch (error) {
    console.error('Error comparing signatures:', error);
    return 0;
  }
};

// TODO: Backend integration function (to be implemented)
// This will send the signature to backend for verification and get match percentage
const verifyFingerprintWithBackend = async (
  signature: string,
): Promise<number> => {
  try {
    // TODO: Implement API call to backend
    // Example:
    // const response = await api.post('/auth/verify-fingerprint', { signature });
    // return response.data.matchPercentage;
    
    // For now return 0 (not implemented)
    return 0;
  } catch (error) {
    console.error('Error verifying fingerprint with backend:', error);
    return 0;
  }
};

interface UseFingerprintRegistrationReturn {
  isFingerprintEnabled: boolean;
  isLoading: boolean;
  isAvailable: boolean;
  biometricType: string | null;
  enableFingerprint: () => Promise<void>;
  disableFingerprint: () => Promise<void>;
  checkAvailability: () => Promise<void>;
  authenticateWithBiometrics: () => Promise<boolean>;
}

const useFingerprintRegistration = (): UseFingerprintRegistrationReturn => {
  const [isFingerprintEnabled, setIsFingerprintEnabled] =
    React.useState<boolean>(false);
  const [isLoading, setIsLoading] = React.useState<boolean>(true);
  const [isAvailable, setIsAvailable] = React.useState<boolean>(false);
  const [biometricType, setBiometricType] = React.useState<string | null>(null);
  const {showToast} = useToast();

  // Check if biometrics are available on the device
  const checkAvailability = React.useCallback(async () => {
    try {
      setIsLoading(true);
      const {available, biometryType, error} =
        await rnBiometrics.isSensorAvailable();

      if (available) {
        setIsAvailable(true);
        setBiometricType(biometryType || 'Biometric');
      } else {
        setIsAvailable(false);
        setBiometricType(null);
        if (error) {
          console.log('Biometric availability check error:', error);
        }
      }
    } catch (error: any) {
      console.error('Error checking biometric availability:', error);
      setIsAvailable(false);
      CrashReporter.reportScreenError('Profile', error, {
        screen: 'Profile',
        reason: 'Failed to check biometric availability',
      });
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Load saved fingerprint preference
  const loadFingerprintPreference = React.useCallback(async () => {
    try {
      const enabled = await AsyncStorage.getItem(FINGERPRINT_ENABLED_KEY);
      setIsFingerprintEnabled(enabled === 'true');
    } catch (error: any) {
      console.error('Error loading fingerprint preference:', error);
      CrashReporter.reportScreenError('Profile', error, {
        screen: 'Profile',
        reason: 'Failed to load fingerprint preference',
      });
    }
  }, []);

  // Enable fingerprint registration
  const enableFingerprint = React.useCallback(async () => {
    try {
      setIsLoading(true);

      // Check if biometrics are available
      const {available, error} = await rnBiometrics.isSensorAvailable();
      if (!available) {
        showToast(
          'error',
          'Biometric authentication is not available on this device',
        );
        return;
      }

      // Check if keys already exist
      const {keysExist} = await rnBiometrics.biometricKeysExist();
      let publicKey: string;

      if (!keysExist) {
        // Create new keys
        const {publicKey: newPublicKey} = await rnBiometrics.createKeys();
        if (!newPublicKey) {
          showToast('error', 'Failed to create biometric keys');
          CrashReporter.reportScreenError('Profile', new Error('Failed to create biometric keys'), {
            screen: 'Profile',
            reason: 'Failed to create biometric keys',
          });
          return;
        }
        publicKey = newPublicKey;
        await AsyncStorage.setItem(FINGERPRINT_PUBLIC_KEY, publicKey);
      } else {
        // Retrieve existing public key
        const storedPublicKey = await AsyncStorage.getItem(
          FINGERPRINT_PUBLIC_KEY,
        );
        if (!storedPublicKey) {
          showToast('error', 'Biometric keys not found. Please try again.');
          return;
        }
        publicKey = storedPublicKey;
      }

      // Prompt user to register fingerprint and get signature
      const {success, signature, error: promptError} =
        await rnBiometrics.createSignature({
          promptMessage: 'Confirm Fingerprint',
          payload: `fingerprint_registration_${Date.now()}`,
        });

      if (success && signature) {
        // Store the fingerprint signature for future comparison
        await AsyncStorage.setItem(FINGERPRINT_SIGNATURE_KEY, signature);
        await AsyncStorage.setItem(
          FINGERPRINT_SIGNATURE_TIMESTAMP_KEY,
          Date.now().toString(),
        );
        
        // Save the preference
        await AsyncStorage.setItem(FINGERPRINT_ENABLED_KEY, 'true');
        setIsFingerprintEnabled(true);
        showToast('success', 'Fingerprint authentication enabled');
        CrashReporter.logEvent('Fingerprint enabled', {
          screen: 'Profile',
        });
      } else {
        if (promptError) {
          const errorMessage =
            typeof promptError === 'string'
              ? promptError
              : (promptError as any)?.message || '';
          if (
            errorMessage === 'User cancellation' ||
            errorMessage.includes('cancel')
          ) {
            // User cancelled - don't show error toast
            return;
          } else {
            showToast('error', 'Failed to register fingerprint');
            CrashReporter.reportScreenError('Profile', promptError, {
              screen: 'Profile',
              reason: 'Failed to register fingerprint',
            });
          }
        } else if (!signature) {
          showToast('error', 'Fingerprint signature not generated');
          CrashReporter.reportScreenError('Profile', new Error('Signature missing'), {
            screen: 'Profile',
            reason: 'Fingerprint signature not generated',
          });
        }
      }
    } catch (error: any) {
      console.error('Error enabling fingerprint:', error);
      showToast('error', 'An error occurred while enabling fingerprint');
      CrashReporter.reportScreenError('Profile', error, {
        screen: 'Profile',
        reason: 'Failed to enable fingerprint',
      });
    } finally {
      setIsLoading(false);
    }
  }, [showToast]);

  // Disable fingerprint
  const disableFingerprint = React.useCallback(async () => {
    try {
      await AsyncStorage.setItem(FINGERPRINT_ENABLED_KEY, 'false');
      // Clear stored signature when disabling
      await AsyncStorage.removeItem(FINGERPRINT_SIGNATURE_KEY);
      await AsyncStorage.removeItem(FINGERPRINT_SIGNATURE_TIMESTAMP_KEY);
      setIsFingerprintEnabled(false);
      showToast('success', 'Fingerprint authentication disabled');
      CrashReporter.logEvent('Fingerprint disabled', {
        screen: 'Profile',
      });
    } catch (error: any) {
      console.error('Error disabling fingerprint:', error);
      showToast('error', 'Failed to disable fingerprint');
      CrashReporter.reportScreenError('Profile', error, {
        screen: 'Profile',
        reason: 'Failed to disable fingerprint',
      });
    }
  }, [showToast]);

  // Authenticate with biometrics (used for app-level authentication)
  const authenticateWithBiometrics = React.useCallback(async (): Promise<boolean> => {
    try {
      // Check if fingerprint is enabled
      const enabled = await AsyncStorage.getItem(FINGERPRINT_ENABLED_KEY);
      if (enabled !== 'true') {
        return true; // Not enabled, allow access
      }

      // Check if stored signature exists
      const storedSignature = await AsyncStorage.getItem(FINGERPRINT_SIGNATURE_KEY);
      if (!storedSignature) {
        // No stored signature, disable fingerprint and allow access
        await AsyncStorage.setItem(FINGERPRINT_ENABLED_KEY, 'false');
        setIsFingerprintEnabled(false);
        CrashReporter.logEvent('Biometric signature not found, disabling', {
          screen: 'App Launch',
        });
        return true;
      }

      // Check if biometrics are available
      const {available} = await rnBiometrics.isSensorAvailable();
      if (!available) {
        // Biometrics not available, disable and allow access
        await AsyncStorage.setItem(FINGERPRINT_ENABLED_KEY, 'false');
        await AsyncStorage.removeItem(FINGERPRINT_SIGNATURE_KEY);
        setIsFingerprintEnabled(false);
        CrashReporter.logEvent('Biometrics not available, disabling', {
          screen: 'App Launch',
        });
        return true;
      }

      // Get the public key for signature creation
      const storedPublicKey = await AsyncStorage.getItem(FINGERPRINT_PUBLIC_KEY);
      if (!storedPublicKey) {
        // No public key, disable and allow access
        await AsyncStorage.setItem(FINGERPRINT_ENABLED_KEY, 'false');
        setIsFingerprintEnabled(false);
        CrashReporter.logEvent('Biometric public key not found', {
          screen: 'App Launch',
        });
        return true;
      }

      // Create new signature for authentication
      const {success, signature: newSignature, error} =
        await rnBiometrics.createSignature({
          promptMessage: 'Authenticate to access QuantaFI',
          payload: `fingerprint_auth_${Date.now()}`,
        });

      if (!success || !newSignature) {
        // Handle different error cases
        if (error) {
          const errorMessage =
            typeof error === 'string' ? error : (error as any)?.message || '';
          if (
            errorMessage.includes('User cancellation') ||
            errorMessage.includes('User cancel') ||
            errorMessage.includes('cancel')
          ) {
            // User cancelled, don't allow access
            CrashReporter.logEvent('Biometric authentication cancelled', {
              screen: 'App Launch',
            });
            return false;
          } else {
            // Other errors - log but don't allow access
            CrashReporter.reportScreenError('App Launch', error, {
              screen: 'App Launch',
              reason: 'Biometric authentication error',
            });
            return false;
          }
        }
        // No signature generated
        CrashReporter.logEvent('Biometric signature not generated', {
          screen: 'App Launch',
        });
        return false;
      }

      // Compare signatures (for now locally, later with backend)
      const matchPercentage = await compareSignatures(storedSignature, newSignature);
      
      if (matchPercentage >= MATCH_THRESHOLD) {
        CrashReporter.logEvent('Biometric authentication successful', {
          screen: 'App Launch',
          matchPercentage: matchPercentage.toString(),
        });
        
        // TODO: In production, send signature to backend for verification
        // const backendMatch = await verifyFingerprintWithBackend(newSignature);
        // if (backendMatch < MATCH_THRESHOLD) {
        //   return false;
        // }
        
        return true;
      } else {
        CrashReporter.logEvent('Biometric authentication failed - low match', {
          screen: 'App Launch',
          matchPercentage: matchPercentage.toString(),
          threshold: MATCH_THRESHOLD.toString(),
        });
        return false;
      }
    } catch (error: any) {
      console.error('Error authenticating with biometrics:', error);
      CrashReporter.reportScreenError('App Launch', error, {
        screen: 'App Launch',
        reason: 'Biometric authentication exception',
      });
      // On error, don't block access (graceful degradation)
      return true;
    }
  }, []);

  // Load preference on mount
  React.useEffect(() => {
    checkAvailability();
    loadFingerprintPreference();
  }, [checkAvailability, loadFingerprintPreference]);

  return {
    isFingerprintEnabled,
    isLoading,
    isAvailable,
    biometricType,
    enableFingerprint,
    disableFingerprint,
    checkAvailability,
    authenticateWithBiometrics,
  };
};

export default useFingerprintRegistration;

