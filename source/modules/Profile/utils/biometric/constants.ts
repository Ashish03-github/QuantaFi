/**
 * Biometric Authentication Constants
 * Storage keys and configuration constants
 */

export const BIOMETRIC_STORAGE_KEYS = {
  BIOMETRIC_KEY: '@biometric_enabled',
  BIOMETRIC_PUBLIC_KEY: '@biometric_public_key',
  FINGERPRINT_ENABLED_KEY: '@fingerprint_enabled',
  FACE_ENABLED_KEY: '@face_enabled',
} as const;

export const BIOMETRIC_PROMPT_MESSAGES = {
  ENABLE_FINGERPRINT: 'Verify fingerprint to enable this feature',
  ENABLE_FACE: 'Verify face authentication to enable this feature',
  AUTHENTICATE_GENERIC: 'Authenticate to access QuantaFI',
  AUTHENTICATE_FINGERPRINT: 'Touch fingerprint sensor to access QuantaFI',
  AUTHENTICATE_FACE: 'Use Face ID to access QuantaFI',
  FALLBACK: 'Use passcode',
} as const;

export const BIOMETRIC_ERROR_CODES = {
  NOT_ENROLLED: 'NOT_ENROLLED',
  BIOMETRICS_NOT_ENROLLED: 'BIOMETRICS_NOT_ENROLLED',
  USER_CANCEL: 'USER_CANCEL',
  MODULE_NOT_FOUND: 'MODULE_NOT_FOUND',
} as const;
