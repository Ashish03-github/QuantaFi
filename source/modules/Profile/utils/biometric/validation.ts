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
 * Face ID check commented out - using fingerprint only
 */
// export const isFaceType = (biometryType?: BiometryType): boolean => {
//   return biometryType === 'FaceID';
// };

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
  // Face ID request check commented out
  // const isRequestingFace = methodType === 'face';

  // For iOS, check exact type match
  // Face ID compatibility check commented out
  // if (availableBiometryType === 'FaceID') {
  //   // iOS Face ID device - only face is compatible
  //   return isRequestingFace;
  // }

  if (availableBiometryType === 'TouchID') {
    // iOS Touch ID device - only fingerprint is compatible
    return isRequestingFingerprint;
  }

  // For Android 'Biometrics' type, fingerprint only (face ID commented out)
  if (availableBiometryType === 'Biometrics') {
    return isRequestingFingerprint; // Only allow fingerprint on Android (face ID commented out)
  }

  // Fallback checks
  if (isRequestingFingerprint) {
    return isFingerprintType(availableBiometryType);
  }

  // Face ID fallback check commented out
  // if (isRequestingFace) {
  //   return isFaceType(availableBiometryType);
  // }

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
  // Face ID error message commented out
  // return 'Face authentication is not available on this device. Please enable face authentication (Face ID) from device settings';
  return 'Biometric authentication is not available on this device.';
};
