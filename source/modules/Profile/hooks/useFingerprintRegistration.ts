import { useState, useEffect, useCallback } from 'react';
import ReactNativeBiometrics, { BiometryType } from 'react-native-biometrics';
import AsyncStorage from '@react-native-async-storage/async-storage';
import useToast from '../../../hooks/useToast';
import CrashReporter from '../../../utils/crashlytics/CrashReporter';

const BIOMETRIC_KEY = '@biometric_enabled';
const BIOMETRIC_PUBLIC_KEY = '@biometric_public_key';
const FINGERPRINT_ENABLED_KEY = '@fingerprint_enabled';
const FACE_ENABLED_KEY = '@face_enabled';

const rnBiometrics = new ReactNativeBiometrics({
  allowDeviceCredentials: false,
});

interface BiometricStatus {
  isFingerprintEnabled: boolean;
  isFaceEnabled: boolean;
  isAvailable: boolean;
  biometricType: BiometryType | null;
  isLoading: boolean;
}

const useFingerprintRegistration = () => {
  const { showToast } = useToast();

  const [status, setStatus] = useState<BiometricStatus>({
    isFingerprintEnabled: false,
    isFaceEnabled: false,
    isAvailable: false,
    biometricType: null,
    isLoading: true,
  });

  // Check if biometrics are enrolled in device settings
  // This is a helper that will be called when trying to enable
  // The actual check happens during enableBiometric via error handling
  const checkBiometricEnrollment = useCallback(async (): Promise<boolean> => {
    try {
      const result = await rnBiometrics.isSensorAvailable();
      return result.available;
    } catch (error: any) {
      console.error('Error checking biometric enrollment:', error);
      return false;
    }
  }, []);

  // Check biometric availability and current status
  const checkBiometricStatus = useCallback(async () => {
    try {
      setStatus(prev => ({ ...prev, isLoading: true }));
      let available = false;
      let biometryType: BiometryType | null = null;

      try {
        const result = await rnBiometrics.isSensorAvailable();
        available = result.available;
        biometryType = result.biometryType || null;
      } catch (sensorError: any) {
        // Native module might not be available in some environments (web, certain emulators)
        console.warn('Biometric sensor check failed (may not be available in this environment):', sensorError?.message || sensorError);

        // If it's a module not found error or similar, treat as unavailable
        if (
          sensorError?.message?.includes('module') ||
          sensorError?.message?.includes('Native') ||
          sensorError?.code === 'MODULE_NOT_FOUND'
        ) {
          available = false;
          biometryType = null;
        } else {
          // Re-throw if it's a different error
          throw sensorError;
        }
      }

      if (!available) {
        setStatus({
          isFingerprintEnabled: false,
          isFaceEnabled: false,
          isAvailable: false,
          biometricType: null,
          isLoading: false,
        });
        return;
      }

      // Check stored biometric preferences from local storage only
      const [fingerprintEnabled, faceEnabled] = await Promise.all([
        AsyncStorage.getItem(FINGERPRINT_ENABLED_KEY),
        AsyncStorage.getItem(FACE_ENABLED_KEY),
      ]);

      // Determine which specific method is enabled based on AsyncStorage
      const isFingerprintEnabledLocal = fingerprintEnabled === 'true';
      const isFaceEnabledLocal = faceEnabled === 'true';

      setStatus({
        isFingerprintEnabled: isFingerprintEnabledLocal,
        isFaceEnabled: isFaceEnabledLocal,
        isAvailable: available,
        biometricType: biometryType,
        isLoading: false,
      });
    } catch (error: any) {
      console.error('Error checking biometric status:', error);

      // Only report to crashlytics if it's not a known "module not available" scenario
      if (
        !error?.message?.includes('module') &&
        !error?.message?.includes('Native') &&
        error?.code !== 'MODULE_NOT_FOUND'
      ) {
        CrashReporter.reportScreenError(error, {
          screen: 'useFingerprintRegistration',
          reason: 'Failed to check biometric status',
          errorMessage: error?.message,
          errorCode: error?.code,
        });
      }

      setStatus({
        isFingerprintEnabled: false,
        isFaceEnabled: false,
        isAvailable: false,
        biometricType: null,
        isLoading: false,
      });
    }
  }, []);

  useEffect(() => {
    checkBiometricStatus();
  }, [checkBiometricStatus]);


  const enableBiometric = async (
    methodType: 'fingerprint' | 'face',
  ): Promise<boolean> => {
    try {
      const isRequestingFingerprint = methodType === 'fingerprint';
      const isRequestingFace = methodType === 'face';

      // Check sensor availability and biometric type
      let sensorResult;
      let availableBiometryType: BiometryType | undefined;

      try {
        sensorResult = await rnBiometrics.isSensorAvailable();
        if (sensorResult.available) {
          availableBiometryType = sensorResult.biometryType;
        }
        // Even if sensor check returns false, we proceed to enrollment check
        // because the sensor might exist but biometrics might not be enrolled
        // The enrollment check will give us specific error messages
      } catch (sensorError: any) {
        // Only show generic error if sensor check throws an exception
        // This indicates sensor truly doesn't exist (hardware/module issue)
        if (
          sensorError?.message?.includes('module') ||
          sensorError?.message?.includes('Native') ||
          sensorError?.code === 'MODULE_NOT_FOUND'
        ) {
          showToast('error', 'Biometric authentication is not available on this device');
          return false;
        }
        // For other errors, proceed to enrollment check for specific messages
      }
      // If we have biometry type info, check if it matches the requested method
      if (availableBiometryType) {
        const isFingerprintType =
          availableBiometryType === 'Biometrics' || // Android fingerprint
          availableBiometryType === 'TouchID';
        const isFaceType =
          availableBiometryType === 'FaceID';

        // Check if the requested method type matches what's available on the device
        if (isRequestingFingerprint && isFaceType) {
          // Device has Face ID but user wants fingerprint
          showToast('error', 'Fingerprint authentication is not available on this device. Please enable fingerprint authentication from device settings');
          return false;
        }

        if (isRequestingFace && isFingerprintType) {
          // Device has fingerprint/TouchID but user wants Face ID
          showToast('error', 'Face authentication is not available on this device. Please enable face authentication (Face ID) from device settings');
          return false;
        }

      }

      let keysCreated = false;
      try {
        // First, ensure keys exist (create if they don't)
        const keysResult = await rnBiometrics.createKeys();
        if (keysResult.publicKey) {
          keysCreated = true;
          await AsyncStorage.setItem(BIOMETRIC_PUBLIC_KEY, keysResult.publicKey);
        }
      } catch (createError: any) {
        // Check if error indicates biometric is not enrolled
        const errorMessage = createError?.message?.toLowerCase() || '';
        const errorCode = createError?.code || '';

        if (
          errorMessage.includes('not enrolled') ||
          errorMessage.includes('no biometrics enrolled') ||
          errorMessage.includes('no fingerprints') ||
          errorMessage.includes('no face id') ||
          errorMessage.includes('no faceid') ||
          errorMessage.includes('no biometric') ||
          errorCode === 'NOT_ENROLLED' ||
          errorCode === 'BIOMETRICS_NOT_ENROLLED'
        ) {
          // Biometric is not enrolled on device - show method-specific message
          if (isRequestingFingerprint) {
            showToast('error', 'Fingerprint authentication is not enabled on your device. Please enable fingerprint authentication from device settings');
          } else {
            showToast('error', 'Face authentication is not enabled on your device. Please enable face authentication (Face ID) from device settings');
          }
          return false;
        }

        // If keys already exist, that's fine - we'll verify enrollment via prompt
        const publicKey = await AsyncStorage.getItem(BIOMETRIC_PUBLIC_KEY);
        if (!publicKey) {
          // Keys don't exist and creation failed - assume not enrolled
          if (isRequestingFingerprint) {
            showToast('error', 'Fingerprint authentication is not enabled on your device. Please enable fingerprint authentication from device settings');
          } else {
            showToast('error', 'Face authentication is not enabled on your device. Please enable face authentication (Face ID) from device settings');
          }
          return false;
        }
      }

      // Verify enrollment by attempting a biometric prompt
      // This is the most reliable check - if biometric isn't enrolled, this will fail
      try {
        const promptMessage = isRequestingFingerprint
          ? 'Verify fingerprint to enable this feature'
          : 'Verify face authentication to enable this feature';

        const promptResult = await rnBiometrics.simplePrompt({
          promptMessage: promptMessage,
          fallbackPromptMessage: 'Use passcode',
        });

        if (!promptResult.success) {
          // User cancelled or authentication failed
          // Don't show error for user cancellation, but don't enable either
          return false;
        }
      } catch (promptError: any) {
        // Check if error indicates biometrics not enrolled
        const errorMessage = promptError?.message?.toLowerCase() || '';
        const errorCode = promptError?.code || '';

        if (
          errorMessage.includes('not enrolled') ||
          errorMessage.includes('no biometrics enrolled') ||
          errorMessage.includes('no fingerprints') ||
          errorMessage.includes('no face id') ||
          errorMessage.includes('no faceid') ||
          errorMessage.includes('no biometric') ||
          errorCode === 'NOT_ENROLLED' ||
          errorCode === 'BIOMETRICS_NOT_ENROLLED'
        ) {
          // Biometric is not enrolled on device - show method-specific message
          if (isRequestingFingerprint) {
            showToast('error', 'Fingerprint authentication is not enabled on your device. Please enable fingerprint authentication from device settings');
          } else {
            showToast('error', 'Face authentication is not enabled on your device. Please enable face authentication (Face ID) from device settings');
          }
          return false;
        }

        // If user cancelled, don't enable (but don't show error)
        if (
          promptError?.message?.includes('UserCancel') ||
          promptError?.message?.includes('cancel') ||
          errorCode === 'USER_CANCEL'
        ) {
          return false;
        }

        // For other errors, don't enable (could be hardware issue, etc.)
        if (isRequestingFingerprint) {
          showToast('error', 'Unable to verify fingerprint enrollment. Please check your device settings');
        } else {
          showToast('error', 'Unable to verify face authentication enrollment. Please check your device settings');
        }
        return false;
      }

      // Store enabled status in AsyncStorage only - separate flags for fingerprint and face
      const storageKey = methodType === 'fingerprint' ? FINGERPRINT_ENABLED_KEY : FACE_ENABLED_KEY;
      await AsyncStorage.setItem(storageKey, 'true');

      // Also keep the general biometric key for backward compatibility
      await AsyncStorage.setItem(BIOMETRIC_KEY, 'true');

      // Update state immediately based on AsyncStorage
      setStatus(prev => ({
        ...prev,
        isFingerprintEnabled: methodType === 'fingerprint' ? true : prev.isFingerprintEnabled,
        isFaceEnabled: methodType === 'face' ? true : prev.isFaceEnabled,
      }));

      showToast(
        'success',
        `${methodType === 'fingerprint' ? 'Fingerprint' : 'Face'} authentication enabled`,
      );

      return true;
    } catch (error: any) {
      console.error('Error enabling biometric:', error);

      CrashReporter.reportScreenError(error, {
        screen: 'useFingerprintRegistration',
        reason: 'Failed to enable biometric',
        method: methodType,
      });

      showToast(
        'error',
        `Failed to enable ${methodType === 'fingerprint' ? 'fingerprint' : 'face'} authentication`,
      );

      // Clean up on error
      try {
        const storageKey = methodType === 'fingerprint' ? FINGERPRINT_ENABLED_KEY : FACE_ENABLED_KEY;
        await AsyncStorage.removeItem(storageKey);
        await AsyncStorage.removeItem(BIOMETRIC_KEY);
      } catch (cleanupError: any) {
        console.error('Error cleaning up:', cleanupError);
      }

      return false;
    }
  };

  // Disable biometric authentication
  const disableBiometric = async (
    methodType: 'fingerprint' | 'face',
  ): Promise<boolean> => {
    try {
      // Check if this is the last enabled method by checking AsyncStorage
      const otherMethodKey = methodType === 'fingerprint' ? FACE_ENABLED_KEY : FINGERPRINT_ENABLED_KEY;
      const otherMethodEnabled = await AsyncStorage.getItem(otherMethodKey);
      const hasOtherMethod = otherMethodEnabled === 'true';

      // Remove the specific method's flag from AsyncStorage
      const storageKey = methodType === 'fingerprint' ? FINGERPRINT_ENABLED_KEY : FACE_ENABLED_KEY;
      await AsyncStorage.removeItem(storageKey);

      // If this is the last method, clean up local storage
      if (!hasOtherMethod) {
        await AsyncStorage.removeItem(BIOMETRIC_KEY);
        try {
          await rnBiometrics.deleteKeys();
        } catch (deleteError: any) {
          // Ignore errors if module not available
          if (
            !deleteError?.message?.includes('module') &&
            !deleteError?.message?.includes('Native') &&
            deleteError?.code !== 'MODULE_NOT_FOUND'
          ) {
            console.error('Error deleting keys during disable:', deleteError);
          }
        }
        await AsyncStorage.removeItem(BIOMETRIC_PUBLIC_KEY);
      }

      // Update state immediately based on AsyncStorage
      setStatus(prev => ({
        ...prev,
        isFingerprintEnabled: methodType === 'fingerprint' ? false : prev.isFingerprintEnabled,
        isFaceEnabled: methodType === 'face' ? false : prev.isFaceEnabled,
      }));

      showToast(
        'success',
        `${methodType === 'fingerprint' ? 'Fingerprint' : 'Face'} authentication disabled`,
      );

      return true;
    } catch (error: any) {
      console.error('Error disabling biometric:', error);
      CrashReporter.reportScreenError(error, {
        screen: 'useFingerprintRegistration',
        reason: 'Failed to disable biometric',
        method: methodType,
      });
      showToast(
        'error',
        `Failed to disable ${methodType === 'fingerprint' ? 'fingerprint' : 'face'} authentication`,
      );
      return false;
    }
  };

  // Authenticate with biometrics (for app unlock)
  // This function is called when app opens and checks if biometric is enabled
  const authenticateWithBiometrics = async (): Promise<boolean> => {
    try {
      // Check which biometric is enabled first
      const [fingerprintEnabled, faceEnabled] = await Promise.all([
        AsyncStorage.getItem(FINGERPRINT_ENABLED_KEY),
        AsyncStorage.getItem(FACE_ENABLED_KEY),
      ]);

      // If neither is enabled, allow access
      if (fingerprintEnabled !== 'true' && faceEnabled !== 'true') {
        console.log('[authenticateWithBiometrics] No biometric enabled in storage');
        return true;
      }

      // Check availability at runtime rather than relying on hook state
      // This ensures we have the latest availability status
      let isAvailableNow = false;
      try {
        const sensorResult = await rnBiometrics.isSensorAvailable();
        isAvailableNow = sensorResult.available;
      } catch (sensorError: any) {
        console.warn('[authenticateWithBiometrics] Error checking sensor availability:', sensorError);
        isAvailableNow = false;
      }

      if (!isAvailableNow) {
        console.log('[authenticateWithBiometrics] Biometrics not available on device');
        return true; // Allow access if biometrics not available
      }

      // Check if keys exist, if not create them now
      let publicKey = await AsyncStorage.getItem(BIOMETRIC_PUBLIC_KEY);

      if (!publicKey) {
        try {
          // Create keys now since biometric is enabled
          const result = await rnBiometrics.createKeys();
          if (result?.publicKey) {
            await AsyncStorage.setItem(BIOMETRIC_PUBLIC_KEY, result.publicKey);
            publicKey = result.publicKey;
          } else {
            // Failed to create keys, allow access (user might not have biometrics enrolled)
            console.warn('Failed to create biometric keys');
            return true;
          }
        } catch (createError: any) {
          // If keys can't be created (e.g., biometrics not enrolled), allow access
          console.warn('Error creating biometric keys:', createError);
          return true;
        }
      }

      // Determine which type of authentication message to show
      let promptMessage = 'Authenticate to access QuantaFI';
      if (fingerprintEnabled === 'true' && faceEnabled === 'true') {
        // Both enabled, use generic message
        promptMessage = 'Authenticate to access QuantaFI';
      } else if (fingerprintEnabled === 'true') {
        promptMessage = 'Touch fingerprint sensor to access QuantaFI';
      } else if (faceEnabled === 'true') {
        promptMessage = 'Use Face ID to access QuantaFI';
      }

      try {
        const result = await rnBiometrics.simplePrompt({
          promptMessage: promptMessage,
          fallbackPromptMessage: 'Use passcode',
        });
        return result.success;
      } catch (promptError: any) {
        // Handle specific error cases
        if (
          promptError?.message?.includes('module') ||
          promptError?.message?.includes('Native') ||
          promptError?.code === 'MODULE_NOT_FOUND'
        ) {
          // Native module not available, allow access (graceful degradation)
          console.warn('Biometric module not available, allowing access');
          return true;
        }

        // Check if error indicates biometrics not enrolled
        const errorMessage = promptError?.message?.toLowerCase() || '';
        const errorCode = promptError?.code || '';

        if (
          errorMessage.includes('not enrolled') ||
          errorMessage.includes('no biometrics enrolled') ||
          errorCode === 'NOT_ENROLLED'
        ) {
          // Biometrics not enrolled in device - disable the flag and allow access
          console.warn('Biometrics not enrolled, disabling flag');
          if (fingerprintEnabled === 'true') {
            await AsyncStorage.removeItem(FINGERPRINT_ENABLED_KEY);
          }
          if (faceEnabled === 'true') {
            await AsyncStorage.removeItem(FACE_ENABLED_KEY);
          }
          await AsyncStorage.removeItem(BIOMETRIC_KEY);
          await checkBiometricStatus();
          return true; // Allow access
        }

        // User cancellation - don't allow access, user can retry
        if (
          promptError?.message?.includes('UserCancel') ||
          promptError?.message?.includes('cancel') ||
          promptError?.code === 'USER_CANCEL'
        ) {
          return false;
        }

        // Re-throw other errors to be handled by outer catch
        throw promptError;
      }
    } catch (error: any) {
      console.error('Error authenticating with biometrics:', error);

      // Only report non-module errors to crashlytics
      if (
        !error?.message?.includes('module') &&
        !error?.message?.includes('Native') &&
        error?.code !== 'MODULE_NOT_FOUND'
      ) {
        CrashReporter.reportScreenError(error, {
          screen: 'useFingerprintRegistration',
          reason: 'Failed to authenticate with biometrics',
          errorMessage: error?.message,
          errorCode: error?.code,
        });
      }

      // On error, allow access (graceful degradation) - user can use passcode fallback
      return false; // Changed to false so user can retry or use passcode
    }
  };

  // Check if any biometric is enabled (for BiometricAuthGuard)
  const isAnyBiometricEnabled = (): boolean => {
    return status.isFingerprintEnabled || status.isFaceEnabled;
  };

  // Get which biometric type is enabled from storage (for app unlock)
  const getEnabledBiometricType = async (): Promise<'fingerprint' | 'face' | 'both' | null> => {
    try {
      const [fingerprintEnabled, faceEnabled] = await Promise.all([
        AsyncStorage.getItem(FINGERPRINT_ENABLED_KEY),
        AsyncStorage.getItem(FACE_ENABLED_KEY),
      ]);

      if (fingerprintEnabled === 'true' && faceEnabled === 'true') {
        return 'both';
      } else if (fingerprintEnabled === 'true') {
        return 'fingerprint';
      } else if (faceEnabled === 'true') {
        return 'face';
      }
      return null;
    } catch (error) {
      console.error('Error getting enabled biometric type:', error);
      return null;
    }
  };

  return {
    isFingerprintEnabled: status.isFingerprintEnabled,
    isFaceEnabled: status.isFaceEnabled,
    isAvailable: status.isAvailable,
    biometricType: status.biometricType,
    isLoading: status.isLoading,
    enableBiometric,
    disableBiometric,
    enableFingerprint: () => enableBiometric('fingerprint'),
    disableFingerprint: () => disableBiometric('fingerprint'),
    enableFace: () => enableBiometric('face'),
    disableFace: () => disableBiometric('face'),
    authenticateWithBiometrics,
    isAnyBiometricEnabled,
    checkBiometricStatus,
    checkBiometricEnrollment,
    getEnabledBiometricType,
  };
};

export default useFingerprintRegistration;

