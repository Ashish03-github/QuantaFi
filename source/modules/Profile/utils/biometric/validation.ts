/**
 * Biometric Validation Utilities
 * Functions to validate biometric types and availability
 */

import { BiometryType } from 'react-native-biometrics';

export type BiometricMethodType = 'fingerprint' | 'face';

/**
 * Check if biometry type is fingerprint
 */
export const isFingerprintType = (biometryType?: BiometryType): boolean => {
  return (
    biometryType === 'Biometrics' || // Android fingerprint
    biometryType === 'TouchID'
  );
};

/**
 * Check if biometry type is face authentication
 */
export const isFaceType = (biometryType?: BiometryType): boolean => {
  return biometryType === 'FaceID';
};

// Check if requested method matches available biometry type
export const isMethodTypeCompatible = (
  methodType: BiometricMethodType,
  availableBiometryType?: BiometryType,
): boolean => {
  if (!availableBiometryType) {
    // Unknown type, allow check via enrollment verification
    return true;
  }

  const isRequestingFingerprint = methodType === 'fingerprint';
  const isRequestingFace = methodType === 'face';

  if (isRequestingFingerprint) {
    return isFingerprintType(availableBiometryType);
  }

  if (isRequestingFace) {
    return isFaceType(availableBiometryType);
  }

  return false;
};

/**
 * Get error message for incompatible biometric type
 */
export const getIncompatibleTypeErrorMessage = (
  methodType: BiometricMethodType,
): string => {
  if (methodType === 'fingerprint') {
    return 'Fingerprint authentication is not available on this device. Please enable fingerprint authentication from device settings';
  }
  return 'Face authentication is not available on this device. Please enable face authentication (Face ID) from device settings';
};
