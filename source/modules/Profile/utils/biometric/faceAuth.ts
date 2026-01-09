/**
 * Face Authentication Methods
 * All face-specific authentication logic
 */

import { Platform } from 'react-native';
import { BiometryType } from 'react-native-biometrics';
import {
  enableBiometricInStorage,
  disableBiometricInStorage,
  isFaceEnabledInStorage,
  isFingerprintEnabledInStorage,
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

/**
 * Check if face authentication is available on the device
 */
export const checkFaceAvailability = async (
  biometryType: BiometryType | null,
): Promise<boolean> => {
  try {
    // First check if method is compatible with device type
    if (biometryType && !isMethodTypeCompatible('face', biometryType)) {
      return false;
    }

    // For iOS FaceID, compatibility check is sufficient
    if (biometryType === 'FaceID') {
      return true;
    }

    // For Android 'Biometrics' type, we need to verify enrollment
    if (biometryType === 'Biometrics') {
      try {
        const sensorResult = await checkSensorAvailability();
        if (!sensorResult.available) {
          return false;
        }
        // Return true for Android - let enableFace verify enrollment
        return true;
      } catch (error: any) {
        return false;
      }
    }

    // Default: if sensor is available, assume method is available
    return true;
  } catch (error: any) {
    console.log('[checkFaceAvailability] Error:', error);
    return false;
  }
};

/**
 * Verify face enrollment
 */
export const verifyFaceEnrollment = async (): Promise<{
  success: boolean;
  cancelled: boolean;
  notEnrolled: boolean;
}> => {
  try {
    const sensorResult = await checkSensorAvailability();
    if (!sensorResult.available) {
      console.log('[verifyFaceEnrollment] Biometric sensor not available');
      return {
        success: false,
        cancelled: false,
        notEnrolled: true, // Sensor not available means not enrolled
      };
    }

    // STRICT CHECK: For iOS, verify the device actually supports face
    if (!verifyIOSMethodCompatibility('face', sensorResult.biometryType || undefined)) {
      console.log('[verifyFaceEnrollment] Face requested but device only has TouchID');
      return {
        success: false,
        cancelled: false,
        notEnrolled: true,
      };
    }

    // Ensure keys exist
    await ensureBiometricKeys();

    // Verify enrollment by prompting - use enable message
    const promptMessage = Platform.OS === 'android'
      ? BIOMETRIC_PROMPT_MESSAGES.ENABLE_FACE_ANDROID
      : BIOMETRIC_PROMPT_MESSAGES.ENABLE_FACE;
    const result = await verifyBiometricEnrollmentWithPrompt(promptMessage);

    // For Android face verification, we need to be extra careful
    if (Platform.OS === 'android' && result.success) {
      console.log('[verifyFaceEnrollment] Face verification successful on Android');
      // Note: We can't verify if face was actually used vs fingerprint
      // Android's BiometricPrompt doesn't tell us which authenticator was used
      // The user must follow the message instructions
    }

    return result;
  } catch (error: any) {
    console.error('[verifyFaceEnrollment] Unexpected error:', error);
    return {
      success: false,
      cancelled: false,
      notEnrolled: false,
    };
  }
};

/**
 * Enable face authentication
 */
export const enableFace = async (
  showToast: (type: 'success' | 'error', message: string) => void,
  onStatusUpdate: (updates: Partial<{
    isFaceEnabled: boolean;
    isFingerprintEnabled: boolean;
    isFaceAvailable: boolean;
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
    if (availableBiometryType && !isMethodTypeCompatible('face', availableBiometryType)) {
      console.log('[enableFace] Method incompatible:', {
        methodType: 'face',
        availableBiometryType,
      });
      showToast('error', getIncompatibleTypeErrorMessage('face'));
      return false;
    }

    // For iOS, double-check device type matches requested method
    if (!verifyIOSMethodCompatibility('face', availableBiometryType)) {
      showToast('error', 'Face authentication is not available on this device. This device only supports Touch ID.');
      return false;
    }

    console.log('[enableFace] Starting verification');

    // MUTUAL EXCLUSIVITY: Only on Android - disable fingerprint when enabling face
    if (Platform.OS === 'android') {
      const fingerprintEnabled = await isFingerprintEnabledInStorage();
      if (fingerprintEnabled) {
        await disableBiometricInStorage('fingerprint');
        await removePreferredBiometricMethod();
        console.log('[enableFace] Disabled fingerprint to enable face-only mode (Android)');
      }
    }

    // Verify enrollment with face
    console.log('[enableFace] Verifying enrollment');
    const enrollmentResult = await verifyFaceEnrollment();
    console.log('[enableFace] Enrollment verification result:', enrollmentResult);

    // If user cancelled, don't show error - just return false silently
    if (enrollmentResult.cancelled) {
      console.log('[enableFace] User cancelled enrollment verification');
      return false;
    }

    if (!enrollmentResult.success) {
      console.log('[enableFace] Enrollment verification failed');
      // Only show error if biometric is actually not enrolled (not cancelled)
      if (enrollmentResult.notEnrolled) {
        const sensorResult = await checkSensorAvailability();
        if (!sensorResult.available) {
          showToast('error', 'Face authentication is not available on this device');
        } else {
          showToast('error', getNotEnabledErrorMessage('face'));
        }
      }
      return false;
    }

    console.log('[enableFace] Enrollment verified successfully');

    // Store enabled status in AsyncStorage
    await enableBiometricInStorage('face');

    // Update state immediately
    onStatusUpdate({
      isFaceEnabled: true,
      isFingerprintEnabled: Platform.OS === 'android' ? false : undefined, // On iOS, keep previous state
      isFaceAvailable: true,
    });

    showToast('success', getEnableSuccessMessage('face'));
    return true;
  } catch (error: any) {
    console.error('Error enabling face:', error);
    showToast('error', getEnableErrorMessage('face'));

    // Clean up on error
    await cleanupMethodStorage('face');
    return false;
  }
};

/**
 * Disable face authentication
 */
export const disableFace = async (
  showToast: (type: 'success' | 'error', message: string) => void,
  onStatusUpdate: (updates: Partial<{
    isFaceEnabled: boolean;
  }>) => void,
  isOtherMethodEnabled: () => Promise<boolean>,
  cleanupBiometricStorage: () => Promise<void>,
): Promise<boolean> => {
  try {
    // Check if other method is enabled
    const hasOtherMethod = await isOtherMethodEnabled();

    // Remove the face flag from storage
    await disableBiometricInStorage('face');

    // If this is the last method, clean up local storage
    if (!hasOtherMethod) {
      await cleanupBiometricStorage();
      await removePreferredBiometricMethod();
      await deleteBiometricKeys();
    } else {
      // If disabling face but fingerprint is still enabled, remove preferred method
      await removePreferredBiometricMethod();
    }

    // Update state immediately
    onStatusUpdate({
      isFaceEnabled: false,
    });

    showToast('success', getDisableSuccessMessage('face'));
    return true;
  } catch (error: any) {
    console.error('Error disabling face:', error);
    showToast('error', getDisableErrorMessage('face'));
    return false;
  }
};

/**
 * Authenticate with face
 */
export const authenticateWithFace = async (): Promise<boolean> => {
  try {
    const faceEnabled = await isFaceEnabledInStorage();
    if (!faceEnabled) {
      return true; // Face not enabled - allow access
    }

    // Check if biometric is available NOW
    const { available: isAvailableNow } = await checkSensorAvailability();
    if (!isAvailableNow) {
      console.warn('[authenticateWithFace] Biometric not available');
      return false;
    }

    // Ensure keys exist
    const publicKey = await ensureBiometricKeys();
    if (!publicKey) {
      console.warn('[authenticateWithFace] Failed to create keys');
      return false;
    }

    // Authenticate with face
    const promptMessage = Platform.OS === 'android'
      ? BIOMETRIC_PROMPT_MESSAGES.AUTHENTICATE_FACE_ANDROID
      : BIOMETRIC_PROMPT_MESSAGES.AUTHENTICATE_FACE;
    const result = await verifyBiometricEnrollmentWithPrompt(promptMessage);

    return result.success;
  } catch (error: any) {
    console.error('[authenticateWithFace] Error:', error);
    return false;
  }
};

