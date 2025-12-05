/**
 * Biometric Authentication Constants
 * Storage keys and configuration constants
 */

export const BIOMETRIC_STORAGE_KEYS = {
  BIOMETRIC_KEY: '@biometric_enabled',
  BIOMETRIC_PUBLIC_KEY: '@biometric_public_key',
  FINGERPRINT_ENABLED_KEY: '@fingerprint_enabled',
  FACE_ENABLED_KEY: '@face_enabled',
  PREFERRED_BIOMETRIC_METHOD: '@preferred_biometric_method', // Stores 'fingerprint' or 'face' for Android
} as const;

export const BIOMETRIC_PROMPT_MESSAGES = {
  // Messages for enabling biometric authentication
  ENABLE_FINGERPRINT: 'Enable Fingerprint Authentication',
  // Face ID messages commented out
  // ENABLE_FACE: 'Enable Face Authentication',
  // ENABLE_FACE_ANDROID: 'Enable Face Authentication',
  // Messages for authenticating (after app is reopened)
  AUTHENTICATE_GENERIC: 'Unlock to use QuantaFI',
  AUTHENTICATE_FINGERPRINT: 'Unlock to use QuantaFI',
  // Face ID messages commented out
  // AUTHENTICATE_FACE: 'Unlock to use QuantaFI',
  // AUTHENTICATE_FACE_ANDROID: 'Unlock to use QuantaFI',
  FALLBACK: 'Use passcode',
} as const;

export const BIOMETRIC_ERROR_CODES = {
  NOT_ENROLLED: 'NOT_ENROLLED',
  BIOMETRICS_NOT_ENROLLED: 'BIOMETRICS_NOT_ENROLLED',
  USER_CANCEL: 'USER_CANCEL',
  MODULE_NOT_FOUND: 'MODULE_NOT_FOUND',
} as const;
