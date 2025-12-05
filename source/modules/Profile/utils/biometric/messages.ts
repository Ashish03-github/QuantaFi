/**
 * Biometric Message Utilities
 * Functions to generate user-facing messages for biometric operations
 */

export type BiometricMethodType = 'fingerprint' | 'face';

/**
 * Get error message for biometric not enabled on device
 */
export const getNotEnabledErrorMessage = (
  methodType: BiometricMethodType,
): string => {
  if (methodType === 'fingerprint') {
    return 'Fingerprint authentication is not enabled on your device. Please enable fingerprint authentication from device settings';
  }
  // Face ID message commented out
  // return 'Face authentication is not enabled on your device. Please enable face authentication (Face ID) from device settings';
  return 'Biometric authentication is not enabled on your device.';
};

/**
 * Get error message for verification failure
 */
export const getVerificationErrorMessage = (
  methodType: BiometricMethodType,
): string => {
  if (methodType === 'fingerprint') {
    return 'Unable to verify fingerprint enrollment. Please check your device settings';
  }
  return 'Unable to verify face authentication enrollment. Please check your device settings';
};

/**
 * Get success message for enabling biometric
 */
export const getEnableSuccessMessage = (methodType: BiometricMethodType): string => {
  const methodName = methodType === 'fingerprint' ? 'Fingerprint' : 'Face';
  return `${methodName} authentication enabled`;
};

/**
 * Get success message for disabling biometric
 */
export const getDisableSuccessMessage = (methodType: BiometricMethodType): string => {
  const methodName = methodType === 'fingerprint' ? 'Fingerprint' : 'Face';
  return `${methodName} authentication disabled`;
};

/**
 * Get error message for enable failure
 */
export const getEnableErrorMessage = (methodType: BiometricMethodType): string => {
  const methodName = methodType === 'fingerprint' ? 'fingerprint' : 'face';
  return `Failed to enable ${methodName} authentication`;
};

/**
 * Get error message for disable failure
 */
export const getDisableErrorMessage = (methodType: BiometricMethodType): string => {
  const methodName = methodType === 'fingerprint' ? 'fingerprint' : 'face';
  return `Failed to disable ${methodName} authentication`;
};

/**
 * Get prompt message for authentication
 */
export const getAuthenticationPromptMessage = (
  fingerprintEnabled: boolean,
  faceEnabled: boolean,
): string => {
  // Face ID logic commented out - using fingerprint only
  // if (fingerprintEnabled && faceEnabled) {
  //   // Both enabled - show message that allows either method
  //   // The system will show the appropriate biometric prompt based on what's available
  //   return 'Use fingerprint or Face ID to access QuantaFI';
  // } else 
  if (fingerprintEnabled) {
    return 'Touch fingerprint sensor to access QuantaFI';
  }
  // Face ID message commented out
  // else if (faceEnabled) {
  //   return 'Use Face ID to access QuantaFI';
  // }
  return 'Authenticate to access QuantaFI';
};
