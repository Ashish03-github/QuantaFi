/**
 * Fingerprint Authentication Methods
 * All fingerprint-specific authentication logic
 */

import { Platform } from 'react-native';
import { BiometryType } from 'react-native-biometrics';
import {
  enableBiometricInStorage,
  disableBiometricInStorage,
  isFingerprintEnabledInStorage,
  isFaceEnabledInStorage,
  savePreferredBiometricMethod,
  removePreferredBiometricMethod,
  cleanupMethodStorage,
} from './storage';
import {
  isMethodTypeCompatible,
  getIncompatibleTypeErrorMessage,
} from './validation';
import {
  getNotEnabledErrorMessage,
  getEnableSuccessMessage,
  getDisableSuccessMessage,
  getEnableErrorMessage,
  getDisableErrorMessage,
} from './messages';
import {
  checkSensorAvailability,
  ensureBiometricKeys,
  verifyBiometricEnrollmentWithPrompt,
  verifyIOSMethodCompatibility,
  deleteBiometricKeys,
} from './sharedBiometricUtils';
import { BIOMETRIC_PROMPT_MESSAGES } from './constants';
import type { BiometricMethodType } from './storage';

/**
 * Check if fingerprint is available on the device
 */
export const checkFingerprintAvailability = async (
  biometryType: BiometryType | null,
): Promise<boolean> => {
  try {
    // First check if method is compatible with device type
    if (biometryType && !isMethodTypeCompatible('fingerprint', biometryType)) {
      return false;
    }

    // For iOS TouchID, compatibility check is sufficient
    if (biometryType === 'TouchID') {
      return true;
    }

    // For Android 'Biometrics' type, we need to verify enrollment
    if (biometryType === 'Biometrics') {
      try {
        const sensorResult = await checkSensorAvailability();
        if (!sensorResult.available) {
          return false;
        }
        // Return true for Android - let enableFingerprint verify enrollment
        return true;
      } catch (error: any) {
        return false;
      }
    }

    // Default: if sensor is available, assume method is available
    return true;
  } catch (error: any) {
    console.log('[checkFingerprintAvailability] Error:', error);
    return false;
  }
};

/**
 * Verify fingerprint enrollment
 */
export const verifyFingerprintEnrollment = async (): Promise<{
  success: boolean;
  cancelled: boolean;
  notEnrolled: boolean;
}> => {
  try {
    const sensorResult = await checkSensorAvailability();
    if (!sensorResult.available) {
      console.log('[verifyFingerprintEnrollment] Biometric sensor not available');
      return {
        success: false,
        cancelled: false,
        notEnrolled: true, // Sensor not available means not enrolled
      };
    }

    // STRICT CHECK: For iOS, verify the device actually supports fingerprint
    if (!verifyIOSMethodCompatibility('fingerprint', sensorResult.biometryType || undefined)) {
      console.log('[verifyFingerprintEnrollment] Fingerprint requested but device only has FaceID');
      return {
        success: false,
        cancelled: false,
        notEnrolled: true,
      };
    }

    // Ensure keys exist
    await ensureBiometricKeys();

    // Verify enrollment by prompting - use enable message
    const promptMessage = BIOMETRIC_PROMPT_MESSAGES.ENABLE_FINGERPRINT;
    const result = await verifyBiometricEnrollmentWithPrompt(promptMessage);

    return result;
  } catch (error: any) {
    console.error('[verifyFingerprintEnrollment] Unexpected error:', error);
    return {
      success: false,
      cancelled: false,
      notEnrolled: false,
    };
  }
};

/**
 * Enable fingerprint authentication
 */
export const enableFingerprint = async (
  showToast: (type: 'success' | 'error', message: string) => void,
  onStatusUpdate: (updates: Partial<{
    isFingerprintEnabled: boolean;
    isFaceEnabled: boolean;
    isFingerprintAvailable: boolean;
  }>) => void,
): Promise<boolean> => {
  try {
    // Check sensor availability
    let availableBiometryType: BiometryType | undefined;
    try {
      const sensorResult = await checkSensorAvailability();
      if (sensorResult.available) {
        availableBiometryType = sensorResult.biometryType || undefined;
      }
    } catch (sensorError: any) {
      if (sensorError?.code === 'MODULE_NOT_FOUND') {
        showToast('error', 'Biometric authentication is not available on this device');
        return false;
      }
    }

    // STRICT CHECK: Verify method is compatible and actually available on device
    if (availableBiometryType && !isMethodTypeCompatible('fingerprint', availableBiometryType)) {
      console.log('[enableFingerprint] Method incompatible:', {
        methodType: 'fingerprint',
        availableBiometryType,
      });
      showToast('error', getIncompatibleTypeErrorMessage('fingerprint'));
      return false;
    }

    // For iOS, double-check device type matches requested method
    if (!verifyIOSMethodCompatibility('fingerprint', availableBiometryType)) {
      showToast('error', 'Fingerprint authentication is not available on this device. This device only supports Face ID.');
      return false;
    }

    console.log('[enableFingerprint] Starting verification');

    // MUTUAL EXCLUSIVITY: Only on Android - disable face when enabling fingerprint
    if (Platform.OS === 'android') {
      const faceEnabled = await isFaceEnabledInStorage();
      if (faceEnabled) {
        await disableBiometricInStorage('face');
        await removePreferredBiometricMethod();
        console.log('[enableFingerprint] Disabled face to enable fingerprint-only mode (Android)');
      }
    }

    // Verify enrollment with fingerprint
    console.log('[enableFingerprint] Verifying enrollment');
    const enrollmentResult = await verifyFingerprintEnrollment();
    console.log('[enableFingerprint] Enrollment verification result:', enrollmentResult);

    // If user cancelled, don't show error - just return false silently
    if (enrollmentResult.cancelled) {
      console.log('[enableFingerprint] User cancelled enrollment verification');
      return false;
    }

    if (!enrollmentResult.success) {
      console.log('[enableFingerprint] Enrollment verification failed');
      // Only show error if biometric is actually not enrolled (not cancelled)
      if (enrollmentResult.notEnrolled) {
        const sensorResult = await checkSensorAvailability();
        if (!sensorResult.available) {
          showToast('error', 'Fingerprint authentication is not available on this device');
        } else {
          showToast('error', getNotEnabledErrorMessage('fingerprint'));
        }
      }
      return false;
    }

    console.log('[enableFingerprint] Enrollment verified successfully');

    // Store enabled status in AsyncStorage
    await enableBiometricInStorage('fingerprint');

    // Update state immediately
    onStatusUpdate({
      isFingerprintEnabled: true,
      isFaceEnabled: Platform.OS === 'android' ? false : undefined, // On iOS, keep previous state
      isFingerprintAvailable: true,
    });

    showToast('success', getEnableSuccessMessage('fingerprint'));
    return true;
  } catch (error: any) {
    console.error('Error enabling fingerprint:', error);
    showToast('error', getEnableErrorMessage('fingerprint'));

    // Clean up on error
    await cleanupMethodStorage('fingerprint');
    return false;
  }
};

/**
 * Disable fingerprint authentication
 */
export const disableFingerprint = async (
  showToast: (type: 'success' | 'error', message: string) => void,
  onStatusUpdate: (updates: Partial<{
    isFingerprintEnabled: boolean;
  }>) => void,
  isOtherMethodEnabled: () => Promise<boolean>,
  cleanupBiometricStorage: () => Promise<void>,
): Promise<boolean> => {
  try {
    // Check if other method is enabled
    const hasOtherMethod = await isOtherMethodEnabled();

    // Remove the fingerprint flag from storage
    await disableBiometricInStorage('fingerprint');

    // If this is the last method, clean up local storage
    if (!hasOtherMethod) {
      await cleanupBiometricStorage();
      await removePreferredBiometricMethod();
      await deleteBiometricKeys();
    } else {
      // If disabling fingerprint but face is still enabled, remove preferred method
      await removePreferredBiometricMethod();
    }

    // Update state immediately
    onStatusUpdate({
      isFingerprintEnabled: false,
    });

    showToast('success', getDisableSuccessMessage('fingerprint'));
    return true;
  } catch (error: any) {
    console.error('Error disabling fingerprint:', error);
    showToast('error', getDisableErrorMessage('fingerprint'));
    return false;
  }
};

/**
 * Authenticate with fingerprint
 */
export const authenticateWithFingerprint = async (): Promise<boolean> => {
  try {
    const fingerprintEnabled = await isFingerprintEnabledInStorage();
    if (!fingerprintEnabled) {
      return true; // Fingerprint not enabled - allow access
    }

    // Check if biometric is available NOW
    const { available: isAvailableNow } = await checkSensorAvailability();
    if (!isAvailableNow) {
      console.warn('[authenticateWithFingerprint] Biometric not available');
      return false;
    }

    // Ensure keys exist
    const publicKey = await ensureBiometricKeys();
    if (!publicKey) {
      console.warn('[authenticateWithFingerprint] Failed to create keys');
      return false;
    }

    // Authenticate with fingerprint
    const promptMessage = BIOMETRIC_PROMPT_MESSAGES.AUTHENTICATE_FINGERPRINT;
    const result = await verifyBiometricEnrollmentWithPrompt(promptMessage);

    return result.success;
  } catch (error: any) {
    console.error('[authenticateWithFingerprint] Error:', error);
    return false;
  }
};

