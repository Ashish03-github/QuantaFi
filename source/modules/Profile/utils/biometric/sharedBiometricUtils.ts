/**
 * Shared Biometric Utilities
 * Common functions used by both fingerprint and face authentication
 */

import { Platform } from 'react-native';
import ReactNativeBiometrics, { BiometryType } from 'react-native-biometrics';
import {
  isNotEnrolledError,
  isModuleNotAvailableError,
  isUserCancelError,
} from './errorHandlers';
import {
  getPublicKeyFromStorage,
  savePublicKeyToStorage,
  removePublicKeyFromStorage,
} from './storage';
import { BIOMETRIC_PROMPT_MESSAGES } from './constants';

const rnBiometrics = new ReactNativeBiometrics({
  allowDeviceCredentials: true,
});

/**
 * Check sensor availability with error handling
 */
export const checkSensorAvailability = async (): Promise<{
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

/**
 * Create or get biometric keys
 */
export const ensureBiometricKeys = async (): Promise<string | null> => {
  try {
    // Try to get existing keys first
    let publicKey = await getPublicKeyFromStorage();
    if (publicKey) {
      return publicKey;
    }

    // Create new keys if they don't exist
    try {
      // Try to delete existing keys first (in case of stale state)
      try {
        await rnBiometrics.deleteKeys();
        await removePublicKeyFromStorage();
      } catch (deleteError) {
        // Keys might not exist, that's okay
        console.log('[ensureBiometricKeys] No existing keys to delete');
      }

      const keysResult = await rnBiometrics.createKeys();
      if (keysResult.publicKey) {
        await savePublicKeyToStorage(keysResult.publicKey);
        return keysResult.publicKey;
      }
    } catch (createError: any) {
      console.log(
        '[ensureBiometricKeys] Error creating keys:',
        createError?.message || createError,
      );
      return null;
    }

    return null;
  } catch (error: any) {
    console.error('[ensureBiometricKeys] Unexpected error:', error);
    return null;
  }
};

/**
 * Result type for enrollment verification
 */
export type EnrollmentVerificationResult = {
  success: boolean;
  cancelled: boolean;
  notEnrolled: boolean;
};

/**
 * Verify biometric enrollment by prompting user
 */
export const verifyBiometricEnrollmentWithPrompt = async (
  promptMessage: string = BIOMETRIC_PROMPT_MESSAGES.AUTHENTICATE_GENERIC,
): Promise<EnrollmentVerificationResult> => {
  try {
    const promptResult = await rnBiometrics.simplePrompt({
      promptMessage: promptMessage,
      fallbackPromptMessage: BIOMETRIC_PROMPT_MESSAGES.FALLBACK,
    });

    return {
      success: promptResult.success,
      cancelled: false,
      notEnrolled: false,
    };
  } catch (promptError: any) {
    console.log(
      '[verifyBiometricEnrollmentWithPrompt] Prompt error:',
      promptError?.message || promptError,
      promptError?.code,
    );

    if (isNotEnrolledError(promptError)) {
      return {
        success: false,
        cancelled: false,
        notEnrolled: true,
      };
    }

    if (isUserCancelError(promptError)) {
      return {
        success: false,
        cancelled: true,
        notEnrolled: false,
      };
    }

    console.error(
      '[verifyBiometricEnrollmentWithPrompt] Unexpected prompt error:',
      promptError,
    );
    return {
      success: false,
      cancelled: false,
      notEnrolled: false,
    };
  }
};

/**
 * Delete biometric keys
 */
export const deleteBiometricKeys = async (): Promise<void> => {
  try {
    await rnBiometrics.deleteKeys();
    await removePublicKeyFromStorage();
  } catch (deleteError: any) {
    // Ignore errors if module not available
    if (!isModuleNotAvailableError(deleteError)) {
      console.error('Error deleting keys:', deleteError);
    }
  }
};

/**
 * Authenticate using biometric prompt
 */
export const authenticateWithBiometricPrompt = async (
  promptMessage: string = BIOMETRIC_PROMPT_MESSAGES.AUTHENTICATE_GENERIC,
): Promise<boolean> => {
  try {
    const result = await rnBiometrics.simplePrompt({
      promptMessage: promptMessage,
      fallbackPromptMessage: BIOMETRIC_PROMPT_MESSAGES.FALLBACK,
    });

    return result.success;
  } catch (promptError: any) {
    console.log(
      '[authenticateWithBiometricPrompt] Prompt error:',
      promptError?.message,
      promptError?.code,
    );

    if (isModuleNotAvailableError(promptError)) {
      return false;
    }

    if (isNotEnrolledError(promptError)) {
      return false;
    }

    if (isUserCancelError(promptError)) {
      return false;
    }

    console.error(
      '[authenticateWithBiometricPrompt] Unexpected error:',
      promptError,
    );
    return false;
  }
};

/**
 * Check if method is compatible with device biometry type (iOS specific check)
 * Face ID compatibility check commented out - using fingerprint only
 */
export const verifyIOSMethodCompatibility = (
  methodType: 'fingerprint' | 'face',
  availableBiometryType: BiometryType | undefined,
): boolean => {
  if (Platform.OS !== 'ios' || !availableBiometryType) {
    return true; // Not iOS or type unknown, let other checks handle it
  }

  // Face ID compatibility check commented out
  // if (methodType === 'face' && availableBiometryType !== 'FaceID') {
  //   return false;
  // }

  if (methodType === 'fingerprint' && availableBiometryType !== 'TouchID') {
    return false;
  }

  return true;
};

