import { useState, useEffect, useCallback } from 'react';
import { Platform } from 'react-native';
import { BiometryType } from 'react-native-biometrics';
import useToast from '../../../hooks/useToast';
import CrashReporter from '../../../utils/crashlytics/CrashReporter';
import {
  BIOMETRIC_PROMPT_MESSAGES,
} from '../utils/biometric/constants';
import {
  shouldReportToCrashlytics,
  isModuleNotAvailableError,
  isNotEnrolledError,
  isUserCancelError,
} from '../utils/biometric/errorHandlers';
import {
  isOtherMethodEnabled,
  getEnabledBiometricTypeFromStorage,
  cleanupBiometricStorage,
  isFingerprintEnabledInStorage,
  isFaceEnabledInStorage,
  getPreferredBiometricMethod,
  disableBiometricInStorage,
} from '../utils/biometric/storage';
import {
  checkSensorAvailability,
  authenticateWithBiometricPrompt,
  ensureBiometricKeys,
} from '../utils/biometric/sharedBiometricUtils';
import {
  checkFingerprintAvailability,
  enableFingerprint,
  disableFingerprint,
  authenticateWithFingerprint,
} from '../utils/biometric/fingerprintAuth';
import {
  checkFaceAvailability,
  enableFace,
  disableFace,
  authenticateWithFace,
} from '../utils/biometric/faceAuth';
import type { BiometricMethodType } from '../utils/biometric/storage';

interface BiometricStatus {
  isFingerprintEnabled: boolean;
  isFaceEnabled: boolean;
  isAvailable: boolean;
  isFingerprintAvailable: boolean;
  isFaceAvailable: boolean;
  biometricType: BiometryType | null;
  isLoading: boolean;
}

const useBiometricAuthentication = () => {
  const { showToast } = useToast();

  const [status, setStatus] = useState<BiometricStatus>({
    isFingerprintEnabled: false,
    isFaceEnabled: false,
    isAvailable: false,
    isFingerprintAvailable: false,
    isFaceAvailable: false,
    biometricType: null,
    isLoading: true,
  });

  // Check individual method availability - delegates to specific auth modules
  const checkMethodAvailability = async (
    methodType: BiometricMethodType,
    biometryType: BiometryType | null,
  ): Promise<boolean> => {
    if (methodType === 'fingerprint') {
      return await checkFingerprintAvailability(biometryType);
    } else {
      return await checkFaceAvailability(biometryType);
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
          isFingerprintAvailable: false,
          isFaceAvailable: false,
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

      // MUTUAL EXCLUSIVITY CHECK: Only on Android - if both are enabled, disable one based on preference
      // On iOS, allow both to be enabled
      if (Platform.OS === 'android' && fingerprintEnabled && faceEnabled) {
        console.warn('[checkBiometricStatus] Both methods enabled on Android - enforcing mutual exclusivity');
        const preferredMethod = await getPreferredBiometricMethod();
        if (preferredMethod === 'fingerprint') {
          await disableBiometricInStorage('face');
        } else {
          await disableBiometricInStorage('fingerprint');
        }
        // Re-check after disabling
        const updatedFingerprintEnabled = await isFingerprintEnabledInStorage();
        const updatedFaceEnabled = await isFaceEnabledInStorage();
        
        // Check individual method availability
        const [fingerprintAvailable, faceAvailable] = await Promise.all([
          checkMethodAvailability('fingerprint', biometryType),
          checkMethodAvailability('face', biometryType),
        ]);

        setStatus({
          isFingerprintEnabled: updatedFingerprintEnabled,
          isFaceEnabled: updatedFaceEnabled,
          isAvailable: available,
          isFingerprintAvailable: fingerprintAvailable,
          isFaceAvailable: faceAvailable,
          biometricType: biometryType,
          isLoading: false,
        });
        return;
      }

      // Check individual method availability
      const [fingerprintAvailable, faceAvailable] = await Promise.all([
        checkMethodAvailability('fingerprint', biometryType),
        checkMethodAvailability('face', biometryType),
      ]);

      setStatus({
        isFingerprintEnabled: fingerprintEnabled,
        isFaceEnabled: faceEnabled,
        isAvailable: available,
        isFingerprintAvailable: fingerprintAvailable,
        isFaceAvailable: faceAvailable,
        biometricType: biometryType,
        isLoading: false,
      });
    } catch (error: any) {
      console.error('Error checking biometric status:', error);

      if (shouldReportToCrashlytics(error)) {
        CrashReporter.reportScreenError(error, {
          screen: 'useBiometricAuthentication',
          reason: 'Failed to check biometric status',
          errorMessage: error?.message,
          errorCode: error?.code,
        });
      }

      setStatus({
        isFingerprintEnabled: false,
        isFaceEnabled: false,
        isAvailable: false,
        isFingerprintAvailable: false,
        isFaceAvailable: false,
        biometricType: null,
        isLoading: false,
      });
    }
  }, []);

  useEffect(() => {
    checkBiometricStatus();
  }, [checkBiometricStatus]);


  // Enable biometric authentication - delegates to specific auth modules
  const enableBiometric = async (
    methodType: BiometricMethodType,
  ): Promise<boolean> => {
    try {
      const onStatusUpdate = (updates: Partial<{
        isFingerprintEnabled: boolean;
        isFaceEnabled: boolean;
        isFingerprintAvailable: boolean;
        isFaceAvailable: boolean;
      }>) => {
        setStatus(prev => ({
          ...prev,
          ...updates,
        }));
      };

      if (methodType === 'fingerprint') {
        return await enableFingerprint(showToast, onStatusUpdate);
      } else {
        return await enableFace(showToast, onStatusUpdate);
      }
    } catch (error: any) {
      console.error('Error enabling biometric:', error);

      CrashReporter.reportScreenError(error, {
        screen: 'useBiometricAuthentication',
        reason: 'Failed to enable biometric',
        method: methodType,
      });

      return false;
    }
  };

  // Disable biometric authentication - delegates to specific auth modules
  const disableBiometric = async (
    methodType: BiometricMethodType,
  ): Promise<boolean> => {
    try {
      const onStatusUpdate = (updates: Partial<{
        isFingerprintEnabled: boolean;
        isFaceEnabled: boolean;
      }>) => {
        setStatus(prev => ({
          ...prev,
          ...updates,
        }));
      };

      const checkOtherMethod = async (): Promise<boolean> => {
        return await isOtherMethodEnabled(methodType);
      };

      if (methodType === 'fingerprint') {
        return await disableFingerprint(showToast, onStatusUpdate, checkOtherMethod, cleanupBiometricStorage);
      } else {
        return await disableFace(showToast, onStatusUpdate, checkOtherMethod, cleanupBiometricStorage);
      }
    } catch (error: any) {
      console.error('Error disabling biometric:', error);
      CrashReporter.reportScreenError(error, {
        screen: 'useBiometricAuthentication',
        reason: 'Failed to disable biometric',
        method: methodType,
      });
      return false;
    }
  };

  const authenticateWithBiometrics = async (): Promise<boolean> => {
    try {
      const enabledType = await getEnabledBiometricTypeFromStorage();
      if (!enabledType) {
        // No biometric enabled - allow access
        return true;
      }

      // Check if biometric is available NOW
      const { available: isAvailableNow } = await checkSensorAvailability();
      if (!isAvailableNow) {
        console.warn('[authenticateWithBiometrics] Biometric not available');
        return false;
      }

      // Ensure keys exist
      const publicKey = await ensureBiometricKeys();
      if (!publicKey) {
        // If keys creation fails due to not enrolled, don't allow access
        console.warn('[authenticateWithBiometrics] Failed to create keys or biometric not enrolled');
        await cleanupBiometricStorage();
        await disableBiometricInStorage('fingerprint');
        await disableBiometricInStorage('face');
        await checkBiometricStatus();
        return false;
      }

      const fingerprintEnabled = await isFingerprintEnabledInStorage();
      const faceEnabled = await isFaceEnabledInStorage();

      // MUTUAL EXCLUSIVITY ENFORCEMENT: Only on Android - ensure only one method is enabled
      // On iOS, allow both methods to be enabled
      if (Platform.OS === 'android' && fingerprintEnabled && faceEnabled) {
        console.warn('[authenticateWithBiometrics] Both methods enabled on Android - enforcing mutual exclusivity');
        const preferredMethod = await getPreferredBiometricMethod();
        if (preferredMethod === 'fingerprint') {
          await disableBiometricInStorage('face');
        } else {
          await disableBiometricInStorage('fingerprint');
        }
        // Re-check after disabling
        const updatedFingerprintEnabled = await isFingerprintEnabledInStorage();
        const updatedFaceEnabled = await isFaceEnabledInStorage();

        // Use the remaining enabled method
        if (updatedFaceEnabled && !updatedFingerprintEnabled) {
          return await authenticateWithFace();
        } else if (updatedFingerprintEnabled && !updatedFaceEnabled) {
          return await authenticateWithFingerprint();
        }
      }

      // On iOS, if both are enabled, use generic message (system will handle which method to use)
      if (Platform.OS === 'ios' && fingerprintEnabled && faceEnabled) {
        const promptMessage = BIOMETRIC_PROMPT_MESSAGES.AUTHENTICATE_GENERIC;
        const authenticated = await authenticateWithBiometricPrompt(promptMessage);

        if (!authenticated) {
          // Check if it's because not enrolled
          const sensorResult = await checkSensorAvailability();
          if (!sensorResult.available) {
            console.warn('[authenticateWithBiometrics] Biometrics not enrolled, disabling flags');
            await cleanupBiometricStorage();
            if (fingerprintEnabled) {
              await disableBiometricInStorage('fingerprint');
            }
            if (faceEnabled) {
              await disableBiometricInStorage('face');
            }
            await checkBiometricStatus();
          }
        }

        return authenticated;
      }

      // Single method enabled - use specific method
      if (fingerprintEnabled) {
        return await authenticateWithFingerprint();
      } else if (faceEnabled) {
        return await authenticateWithFace();
      }

      // Fallback to generic prompt
      const promptMessage = BIOMETRIC_PROMPT_MESSAGES.AUTHENTICATE_GENERIC;
      return await authenticateWithBiometricPrompt(promptMessage);
    } catch (error: any) {
      if (shouldReportToCrashlytics(error)) {
        CrashReporter.reportScreenError(error, {
          screen: 'useBiometricAuthentication',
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
      const { available } = await checkSensorAvailability();
      return available;
    } catch (error: any) {
      console.error('Error checking biometric enrollment:', error);
      return false;
    }
  }, []);

  return {
    isFingerprintEnabled: status.isFingerprintEnabled,
    isFaceEnabled: status.isFaceEnabled,
    isAvailable: status.isAvailable,
    isFingerprintAvailable: status.isFingerprintAvailable,
    isFaceAvailable: status.isFaceAvailable,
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

export default useBiometricAuthentication;

