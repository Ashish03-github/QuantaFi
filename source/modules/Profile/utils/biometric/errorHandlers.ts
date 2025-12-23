/**
 * Biometric Error Handling Utilities
 * Functions to detect and handle biometric-related errors
 */

export interface BiometricError {
  message?: string;
  code?: string;
}

/**
 * Check if error indicates biometric is not enrolled
 */
export const isNotEnrolledError = (error: BiometricError): boolean => {
  const errorMessage = error?.message?.toLowerCase() || '';
  const errorCode = error?.code || '';

  return (
    errorMessage.includes('not enrolled') ||
    errorMessage.includes('no biometrics enrolled') ||
    errorMessage.includes('no fingerprints') ||
    // Face ID error checks commented out
    // errorMessage.includes('no face id') ||
    // errorMessage.includes('no faceid') ||
    errorMessage.includes('no biometric') ||
    errorCode === 'NOT_ENROLLED' ||
    errorCode === 'BIOMETRICS_NOT_ENROLLED'
  );
};

/**
 * Check if error indicates module/hardware not available
 */
export const isModuleNotAvailableError = (error: BiometricError): boolean => {
  const errorMessage = error?.message || '';
  const errorCode = error?.code || '';

  return (
    errorMessage.includes('module') ||
    errorMessage.includes('Native') ||
    errorCode === 'MODULE_NOT_FOUND'
  );
};

/**
 * Check if error indicates user cancellation
 */
export const isUserCancelError = (error: BiometricError): boolean => {
  const errorMessage = error?.message?.toLowerCase() || '';
  const errorCode = error?.code || '';

  return (
    errorMessage.includes('usercancel') ||
    errorMessage.includes('cancel') ||
    errorCode === 'USER_CANCEL'
  );
};

/**
 * Check if error should be reported to crashlytics
 */
export const shouldReportToCrashlytics = (error: BiometricError): boolean => {
  return !isModuleNotAvailableError(error);
};
