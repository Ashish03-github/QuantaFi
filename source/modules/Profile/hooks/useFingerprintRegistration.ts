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
  allowDeviceCredentials: true,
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
      // First check if biometric is available
      const sensorResult = await rnBiometrics.isSensorAvailable();
      if (!sensorResult.available) {
        console.log('[verifyBiometricEnrollment] Biometric sensor not available');
        return false;
      }

      // Try to create keys to verify enrollment
      // If keys already exist, delete them first to force fresh check
      let keysCreated = false;
      try {
        // Try to delete existing keys first
        try {
          await rnBiometrics.deleteKeys();
          await removePublicKeyFromStorage();
        } catch (deleteError) {
          // Keys might not exist, that's okay
          console.log('[verifyBiometricEnrollment] No existing keys to delete');
        }

        const keysResult = await rnBiometrics.createKeys();
        if (keysResult.publicKey) {
          await savePublicKeyToStorage(keysResult.publicKey);
          keysCreated = true;
          console.log('[verifyBiometricEnrollment] Keys created successfully');
        }
      } catch (createError: any) {
        console.log('[verifyBiometricEnrollment] Error creating keys:', createError?.message || createError);

        // Check if error indicates not enrolled
        if (isNotEnrolledError(createError)) {
          console.log('[verifyBiometricEnrollment] Not enrolled error detected');
          return false;
        }

        // If keys already exist error, try to use existing keys
        // Some devices return this error when keys exist
        const publicKey = await getPublicKeyFromStorage();
        if (publicKey) {
          console.log('[verifyBiometricEnrollment] Using existing keys');
          keysCreated = true;
        } else {
          // Keys don't exist and creation failed with non-enrollment error
          // This might be a temporary issue, so we'll still try to prompt
          console.log('[verifyBiometricEnrollment] Keys don\'t exist but will try prompt anyway');
        }
      }

      // Verify enrollment by attempting a biometric prompt
      // This is the real test - if face/fingerprint is enrolled, prompt will work
      try {
        const promptMessage =
          methodType === 'fingerprint'
            ? BIOMETRIC_PROMPT_MESSAGES.ENABLE_FINGERPRINT
            : BIOMETRIC_PROMPT_MESSAGES.ENABLE_FACE;

        console.log('[verifyBiometricEnrollment] Attempting prompt with message:', promptMessage);

        const promptResult = await rnBiometrics.simplePrompt({
          promptMessage: promptMessage,
          fallbackPromptMessage: BIOMETRIC_PROMPT_MESSAGES.FALLBACK,
        });

        console.log('[verifyBiometricEnrollment] Prompt result:', promptResult.success);
        return promptResult.success;
      } catch (promptError: any) {
        console.log('[verifyBiometricEnrollment] Prompt error:', promptError?.message || promptError, promptError?.code);

        // Check for not enrolled error
        if (isNotEnrolledError(promptError)) {
          console.log('[verifyBiometricEnrollment] Not enrolled error from prompt');
          return false;
        }

        // User cancellation - return false but don't show error
        if (isUserCancelError(promptError)) {
          console.log('[verifyBiometricEnrollment] User cancelled');
          return false;
        }

        // For other errors, log them but don't assume not enrolled
        // Some errors might be temporary or unrelated to enrollment
        console.error('[verifyBiometricEnrollment] Unexpected prompt error:', promptError);

        // If we have keys but prompt failed with unknown error, 
        // it might be a temporary issue - return false to be safe
        return false;
      }
    } catch (error: any) {
      console.error('[verifyBiometricEnrollment] Unexpected error:', error);

      // Check if error indicates not enrolled
      if (isNotEnrolledError(error)) {
        return false;
      }

      // For unknown errors, return false to be safe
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
        console.log('[enableBiometric] Method incompatible:', {
          methodType,
          availableBiometryType,
        });
        showToast('error', getIncompatibleTypeErrorMessage(methodType));
        return false;
      }

      console.log('[enableBiometric] Starting verification for:', methodType);

      // Verify enrollment
      console.log('[enableBiometric] Verifying enrollment for:', methodType);
      const isEnrolled = await verifyBiometricEnrollment(methodType);
      console.log('[enableBiometric] Enrollment verification result:', isEnrolled);

      if (!isEnrolled) {
        console.log('[enableBiometric] Enrollment verification failed, showing error message');
        showToast('error', getNotEnabledErrorMessage(methodType));
        return false;
      }

      console.log('[enableBiometric] Enrollment verified successfully');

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

  const authenticateWithBiometrics = async (): Promise<boolean> => {
    try {
      const enabledType = await getEnabledBiometricTypeFromStorage();
      if (!enabledType) {
        return true;
      }
      const { available: isAvailableNow } = await checkSensorAvailability();
      if (!isAvailableNow) {
        return true;
      }
      let publicKey = await getPublicKeyFromStorage();
      if (!publicKey) {
        try {
          const result = await rnBiometrics.createKeys();
          if (result?.publicKey) {
            await savePublicKeyToStorage(result.publicKey);
            publicKey = result.publicKey;
          } else {
            return true;
          }
        } catch (createError: any) {
          return true;
        }
      }
      const fingerprintEnabled = await isFingerprintEnabledInStorage();
      const faceEnabled = await isFaceEnabledInStorage();
      let promptMessage = getAuthenticationPromptMessage(
        fingerprintEnabled,
        faceEnabled,
      );
      const { biometryType } = await checkSensorAvailability();
      if (fingerprintEnabled && faceEnabled && biometryType === 'Biometrics') {
        promptMessage = 'Use fingerprint or face unlock to access QuantaFI';
      }

      try {
        const result = await rnBiometrics.simplePrompt({
          promptMessage: promptMessage,
          fallbackPromptMessage: BIOMETRIC_PROMPT_MESSAGES.FALLBACK,
        });
        return result.success;
      } catch (promptError: any) {
        if (isModuleNotAvailableError(promptError)) {
          console.warn('Biometric module not available, allowing access');
          return true;
        }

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

        if (isUserCancelError(promptError)) {
          return false;
        }

        throw promptError;
      }
    } catch (error: any) {
      if (shouldReportToCrashlytics(error)) {
        CrashReporter.reportScreenError(error, {
          screen: 'useFingerprintRegistration',
          reason: 'Failed to authenticate with biometrics',
          errorMessage: error?.message,
          errorCode: error?.code,
        });
      }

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