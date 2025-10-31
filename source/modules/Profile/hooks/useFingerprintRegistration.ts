import { useState, useEffect, useCallback } from 'react';
import ReactNativeBiometrics, { BiometryType } from 'react-native-biometrics';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../../redux/store';
import AsyncStorage from '@react-native-async-storage/async-storage';
import useApi from '../../../hooks/useApi';
import useToast from '../../../hooks/useToast';
import { getLoggedinUserDetails } from '../../../redux/reducers/user/index.actions';
import { ISecurityPreferenceResponse } from '../../../hooks/index.type';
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
  const dispatch = useDispatch();
  const loggedInUser = useSelector((state: RootState) => state.loggedInUser);
  const { showToast } = useToast();
  const { loading: updateLoading, makeApiCall } = useApi({
    url: '/auth/profile',
    method: 'PUT',
  });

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

      // Check stored biometric preferences from local storage
      const [fingerprintEnabled, faceEnabled, publicKey, securityMethods] = await Promise.all([
        AsyncStorage.getItem(FINGERPRINT_ENABLED_KEY),
        AsyncStorage.getItem(FACE_ENABLED_KEY),
        AsyncStorage.getItem(BIOMETRIC_PUBLIC_KEY),
        Promise.resolve(
          (loggedInUser.user?.userProfile as any)?.securityMethods || [],
        ),
      ]);

      // Determine which specific method is enabled in local storage
      const isFingerprintEnabledLocal = fingerprintEnabled === 'true' && !!publicKey;
      const isFaceEnabledLocal = faceEnabled === 'true' && !!publicKey;

      // Also check backend security methods for consistency
      const isFingerprintInBackend = securityMethods.includes('fingerprint');
      const isFaceInBackend = securityMethods.includes('face');

      // Consider enabled if it's enabled in local storage AND backend
      const fingerprintEnabledFinal = isFingerprintEnabledLocal && isFingerprintInBackend;
      const faceEnabledFinal = isFaceEnabledLocal && isFaceInBackend;

      setStatus({
        isFingerprintEnabled: fingerprintEnabledFinal,
        isFaceEnabled: faceEnabledFinal,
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
  }, [loggedInUser]);

  useEffect(() => {
    checkBiometricStatus();
  }, [checkBiometricStatus]);

  // Update security methods in backend
  const updateSecurityMethods = async (
    methods: string[],
    methodType: 'fingerprint' | 'face',
  ) => {
    try {
      const currentMethods =
        (loggedInUser.user?.userProfile as any)?.securityMethods || [];

      // Remove the method type if disabling, add if enabling
      let updatedMethods: string[];
      if (methods.includes(methodType)) {
        // Enabling - add method if not already present
        updatedMethods = currentMethods.includes(methodType)
          ? currentMethods
          : [...currentMethods, methodType];
      } else {
        // Disabling - remove method
        updatedMethods = currentMethods.filter((m: string) => m !== methodType);
      }

      const { response, error } = await makeApiCall<
        { securityMethods: string[] },
        ISecurityPreferenceResponse
      >({
        securityMethods: updatedMethods,
      });

      if (response?.success) {
        // Refresh user profile to get updated security methods
        dispatch(getLoggedinUserDetails());
        return true;
      }

      if (error) {
        showToast('error', error.message || 'Failed to update security preferences');
      }
      return false;
    } catch (error: any) {
      console.error('Error updating security methods:', error);
      CrashReporter.reportScreenError(error, {
        screen: 'useFingerprintRegistration',
        reason: 'Failed to update security methods',
      });
      showToast('error', 'Failed to update security preferences');
      return false;
    }
  };

  const enableBiometric = async (
    methodType: 'fingerprint' | 'face',
  ): Promise<boolean> => {
    try {
      if (!status.isAvailable) {
        showToast('error', 'Biometric authentication is not available on this device');
        return false;
      }

      try {
        const result = await rnBiometrics.isSensorAvailable();
        if (!result.available) {
          showToast('error', 'Biometric authentication is not available on this device');
          return false;
        }
      } catch (sensorError: any) {
        showToast('error', 'Biometric authentication is not available on this device');
        return false;
      }

      // Store enabled status - separate flags for fingerprint and face
      const storageKey = methodType === 'fingerprint' ? FINGERPRINT_ENABLED_KEY : FACE_ENABLED_KEY;
      await AsyncStorage.setItem(storageKey, 'true');

      // Also keep the general biometric key for backward compatibility
      await AsyncStorage.setItem(BIOMETRIC_KEY, 'true');

      // Update backend with security method
      const updateSuccess = await updateSecurityMethods(
        [methodType],
        methodType,
      );

      if (updateSuccess) {
        showToast(
          'success',
          `${methodType === 'fingerprint' ? 'Fingerprint' : 'Face'} authentication enabled`,
        );
        await checkBiometricStatus();
        return true;
      }

      // If backend update fails, clean up local storage
      await AsyncStorage.removeItem(storageKey);
      await AsyncStorage.removeItem(BIOMETRIC_KEY);

      return false;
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
      // Check if this is the last enabled method
      const securityMethods =
        (loggedInUser.user?.userProfile as any)?.securityMethods || [];
      const otherMethod =
        methodType === 'fingerprint' ? 'face' : 'fingerprint';
      const hasOtherMethod = securityMethods.includes(otherMethod);

      // Update backend first
      const updateSuccess = await updateSecurityMethods([], methodType);

      if (!updateSuccess) {
        showToast('error', 'Failed to update security preferences');
        return false;
      }

      // Remove the specific method's flag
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

      showToast(
        'success',
        `${methodType === 'fingerprint' ? 'Fingerprint' : 'Face'} authentication disabled`,
      );

      await checkBiometricStatus();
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
    isLoading: status.isLoading || updateLoading,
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

