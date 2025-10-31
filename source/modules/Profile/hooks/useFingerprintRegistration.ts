import { useState, useEffect, useCallback } from 'react';
import ReactNativeBiometrics, { BiometryType } from 'react-native-biometrics';
import useToast from '../../../hooks/useToast';
import CrashReporter from '../../../utils/crashlytics/CrashReporter';
import {
  BIOMETRIC_STORAGE_KEYS,
  BIOMETRIC_PROMPT_MESSAGES,
} from '../utils/biometric/constants';
import {
  isNotEnrolledError,
  isModuleNotAvailableError,
  isUserCancelError,
  shouldReportToCrashlytics,
} from '../utils/biometric/errorHandlers';
import {
  enableBiometricInStorage,
  disableBiometricInStorage,
  isOtherMethodEnabled,
  getEnabledBiometricTypeFromStorage,
  getPublicKeyFromStorage,
  savePublicKeyToStorage,
  removePublicKeyFromStorage,
  cleanupBiometricStorage,
  cleanupMethodStorage,
  isFingerprintEnabledInStorage,
  isFaceEnabledInStorage,
} from '../utils/biometric/storage';
import {
  isMethodTypeCompatible,
  getIncompatibleTypeErrorMessage,
} from '../utils/biometric/validation';
import {
  getNotEnabledErrorMessage,
  getVerificationErrorMessage,
  getEnableSuccessMessage,
  getDisableSuccessMessage,
  getEnableErrorMessage,
  getDisableErrorMessage,
  getAuthenticationPromptMessage,
} from '../utils/biometric/messages';
import type { BiometricMethodType } from '../utils/biometric/storage';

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

  //Check sensor availability with error handling
  const checkSensorAvailability = async (): Promise<{
    available: boolean;
    biometryType: BiometryType | null;
  }> => {
    try {
      const result = await rnBiometrics.isSensorAvailable();
      return {
        available: result.available,
        biometryType: result.biometryType || null,
      };
    } catch (sensorError: any) {
      console.warn(
        'Biometric sensor check failed (may not be available in this environment):',
        sensorError?.message || sensorError,
      );

      if (isModuleNotAvailableError(sensorError)) {
        return { available: false, biometryType: null };
      }

      throw sensorError;
    }
  };

  // Check biometric availability and current status
  const checkBiometricStatus = useCallback(async () => {
    try {
      setStatus(prev => ({ ...prev, isLoading: true }));

      const { available, biometryType } = await checkSensorAvailability();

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
      const [fingerprintEnabled, faceEnabled] = await Promise.all([
        isFingerprintEnabledInStorage(),
        isFaceEnabledInStorage(),
      ]);

      setStatus({
        isFingerprintEnabled: fingerprintEnabled,
        isFaceEnabled: faceEnabled,
        isAvailable: available,
        biometricType: biometryType,
        isLoading: false,
      });
    } catch (error: any) {
      console.error('Error checking biometric status:', error);

      if (shouldReportToCrashlytics(error)) {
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

  // Verify biometric enrollment by creating keys and prompting
  const verifyBiometricEnrollment = async (
    methodType: BiometricMethodType,
  ): Promise<boolean> => {
    try {
      // Try to create keys to verify enrollment
      const keysResult = await rnBiometrics.createKeys();
      if (keysResult.publicKey) {
        await savePublicKeyToStorage(keysResult.publicKey);
      }
    } catch (createError: any) {
      if (isNotEnrolledError(createError)) {
        return false;
      }

      // If keys already exist, that's fine - we'll verify via prompt
      const publicKey = await getPublicKeyFromStorage();
      if (!publicKey) {
        // Keys don't exist and creation failed - assume not enrolled
        return false;
      }
    }

    // Verify enrollment by attempting a biometric prompt
    try {
      const promptMessage =
        methodType === 'fingerprint'
          ? BIOMETRIC_PROMPT_MESSAGES.ENABLE_FINGERPRINT
          : BIOMETRIC_PROMPT_MESSAGES.ENABLE_FACE;

      const promptResult = await rnBiometrics.simplePrompt({
        promptMessage: promptMessage,
        fallbackPromptMessage: BIOMETRIC_PROMPT_MESSAGES.FALLBACK,
      });

      return promptResult.success;
    } catch (promptError: any) {
      if (isNotEnrolledError(promptError)) {
        return false;
      }

      // User cancellation - return false but don't show error
      if (isUserCancelError(promptError)) {
        return false;
      }

      // Other errors indicate enrollment verification failure
      return false;
    }
  };

  // Enable biometric authentication
  const enableBiometric = async (
    methodType: BiometricMethodType,
  ): Promise<boolean> => {
    try {
      // Check sensor availability
      let availableBiometryType: BiometryType | undefined;
      try {
        const sensorResult = await rnBiometrics.isSensorAvailable();
        if (sensorResult.available) {
          availableBiometryType = sensorResult.biometryType;
        }
      } catch (sensorError: any) {
        // Only show generic error for hardware/module issues
        if (isModuleNotAvailableError(sensorError)) {
          showToast('error', 'Biometric authentication is not available on this device');
          return false;
        }
        // For other errors, proceed to enrollment check
      }

      // Check if requested method type is compatible with device
      if (availableBiometryType && !isMethodTypeCompatible(methodType, availableBiometryType)) {
        showToast('error', getIncompatibleTypeErrorMessage(methodType));
        return false;
      }

      // Verify enrollment
      const isEnrolled = await verifyBiometricEnrollment(methodType);
      if (!isEnrolled) {
        showToast('error', getNotEnabledErrorMessage(methodType));
        return false;
      }

      // Store enabled status in AsyncStorage
      await enableBiometricInStorage(methodType);

      // Update state immediately
      setStatus(prev => ({
        ...prev,
        isFingerprintEnabled:
          methodType === 'fingerprint' ? true : prev.isFingerprintEnabled,
        isFaceEnabled: methodType === 'face' ? true : prev.isFaceEnabled,
      }));

      showToast('success', getEnableSuccessMessage(methodType));
      return true;
    } catch (error: any) {
      console.error('Error enabling biometric:', error);

      CrashReporter.reportScreenError(error, {
        screen: 'useFingerprintRegistration',
        reason: 'Failed to enable biometric',
        method: methodType,
      });

      showToast('error', getEnableErrorMessage(methodType));

      // Clean up on error
      await cleanupMethodStorage(methodType);
      return false;
    }
  };

  // Disable biometric authentication
  const disableBiometric = async (
    methodType: BiometricMethodType,
  ): Promise<boolean> => {
    try {
      // Check if other method is enabled
      const hasOtherMethod = await isOtherMethodEnabled(methodType);

      // Remove the specific method's flag from storage
      await disableBiometricInStorage(methodType);

      // If this is the last method, clean up local storage
      if (!hasOtherMethod) {
        await cleanupBiometricStorage();
        try {
          await rnBiometrics.deleteKeys();
        } catch (deleteError: any) {
          // Ignore errors if module not available
          if (!isModuleNotAvailableError(deleteError)) {
            console.error('Error deleting keys during disable:', deleteError);
          }
        }
        await removePublicKeyFromStorage();
      }

      // Update state immediately
      setStatus(prev => ({
        ...prev,
        isFingerprintEnabled:
          methodType === 'fingerprint' ? false : prev.isFingerprintEnabled,
        isFaceEnabled: methodType === 'face' ? false : prev.isFaceEnabled,
      }));

      showToast('success', getDisableSuccessMessage(methodType));
      return true;
    } catch (error: any) {
      console.error('Error disabling biometric:', error);
      CrashReporter.reportScreenError(error, {
        screen: 'useFingerprintRegistration',
        reason: 'Failed to disable biometric',
        method: methodType,
      });
      showToast('error', getDisableErrorMessage(methodType));
      return false;
    }
  };

  // Authenticate with biometrics (for app unlock)
  const authenticateWithBiometrics = async (): Promise<boolean> => {
    try {
      // Check which biometric is enabled
      const enabledType = await getEnabledBiometricTypeFromStorage();

      // If neither is enabled, allow access
      if (!enabledType) {
        console.log('[authenticateWithBiometrics] No biometric enabled in storage');
        return true;
      }

      // Check availability at runtime
      const { available: isAvailableNow } = await checkSensorAvailability();

      if (!isAvailableNow) {
        console.log('[authenticateWithBiometrics] Biometrics not available on device');
        return true; // Allow access if biometrics not available
      }

      // Check if keys exist, if not create them
      let publicKey = await getPublicKeyFromStorage();

      if (!publicKey) {
        try {
          const result = await rnBiometrics.createKeys();
          if (result?.publicKey) {
            await savePublicKeyToStorage(result.publicKey);
            publicKey = result.publicKey;
          } else {
            console.warn('Failed to create biometric keys');
            return true;
          }
        } catch (createError: any) {
          console.warn('Error creating biometric keys:', createError);
          return true;
        }
      }

      // Get prompt message based on enabled type
      const fingerprintEnabled = await isFingerprintEnabledInStorage();
      const faceEnabled = await isFaceEnabledInStorage();
      const promptMessage = getAuthenticationPromptMessage(
        fingerprintEnabled,
        faceEnabled,
      );

      try {
        const result = await rnBiometrics.simplePrompt({
          promptMessage: promptMessage,
          fallbackPromptMessage: BIOMETRIC_PROMPT_MESSAGES.FALLBACK,
        });
        return result.success;
      } catch (promptError: any) {
        // Handle module not available
        if (isModuleNotAvailableError(promptError)) {
          console.warn('Biometric module not available, allowing access');
          return true;
        }

        // Check if biometrics not enrolled
        if (isNotEnrolledError(promptError)) {
          console.warn('Biometrics not enrolled, disabling flag');
          await cleanupBiometricStorage();
          if (fingerprintEnabled) {
            await disableBiometricInStorage('fingerprint');
          }
          if (faceEnabled) {
            await disableBiometricInStorage('face');
          }
          await checkBiometricStatus();
          return true; // Allow access
        }

        // User cancellation - don't allow access
        if (isUserCancelError(promptError)) {
          return false;
        }

        // Re-throw other errors
        throw promptError;
      }
    } catch (error: any) {
      console.error('Error authenticating with biometrics:', error);

      if (shouldReportToCrashlytics(error)) {
        CrashReporter.reportScreenError(error, {
          screen: 'useFingerprintRegistration',
          reason: 'Failed to authenticate with biometrics',
          errorMessage: error?.message,
          errorCode: error?.code,
        });
      }

      // On error, don't allow access (user can retry)
      return false;
    }
  };

  // Check if any biometric is enabled
  const isAnyBiometricEnabled = (): boolean => {
    return status.isFingerprintEnabled || status.isFaceEnabled;
  };


  // Get which biometric type is enabled from storage
  const getEnabledBiometricType = async (): Promise<
    'fingerprint' | 'face' | 'both' | null
  > => {
    return await getEnabledBiometricTypeFromStorage();
  };

  // Check biometric enrollment (legacy support)
  const checkBiometricEnrollment = useCallback(async (): Promise<boolean> => {
    try {
      const result = await rnBiometrics.isSensorAvailable();
      return result.available;
    } catch (error: any) {
      console.error('Error checking biometric enrollment:', error);
      return false;
    }
  }, []);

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