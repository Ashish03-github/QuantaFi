/**
 * Biometric Storage Utilities
 * Functions to manage biometric settings in AsyncStorage
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import { BIOMETRIC_STORAGE_KEYS } from './constants';

export type BiometricMethodType = 'fingerprint' | 'face';

/**
 * Get storage key for a specific biometric method
 */
export const getStorageKey = (methodType: BiometricMethodType): string => {
  return methodType === 'fingerprint'
    ? BIOMETRIC_STORAGE_KEYS.FINGERPRINT_ENABLED_KEY
    : BIOMETRIC_STORAGE_KEYS.FACE_ENABLED_KEY;
};

/**
 * Check if fingerprint is enabled in storage
 */
export const isFingerprintEnabledInStorage = async (): Promise<boolean> => {
  const value = await AsyncStorage.getItem(
    BIOMETRIC_STORAGE_KEYS.FINGERPRINT_ENABLED_KEY,
  );
  return value === 'true';
};

/**
 * Check if face authentication is enabled in storage
 */
export const isFaceEnabledInStorage = async (): Promise<boolean> => {
  const value = await AsyncStorage.getItem(BIOMETRIC_STORAGE_KEYS.FACE_ENABLED_KEY);
  return value === 'true';
};

/**
 * Enable biometric method in storage
 */
export const enableBiometricInStorage = async (
  methodType: BiometricMethodType,
): Promise<void> => {
  const storageKey = getStorageKey(methodType);
  await AsyncStorage.setItem(storageKey, 'true');
  await AsyncStorage.setItem(BIOMETRIC_STORAGE_KEYS.BIOMETRIC_KEY, 'true');
};

/**
 * Disable biometric method in storage
 */
export const disableBiometricInStorage = async (
  methodType: BiometricMethodType,
): Promise<void> => {
  const storageKey = getStorageKey(methodType);
  await AsyncStorage.removeItem(storageKey);
};

/**
 * Check if other biometric method is enabled
 */
export const isOtherMethodEnabled = async (
  methodType: BiometricMethodType,
): Promise<boolean> => {
  const otherMethodKey =
    methodType === 'fingerprint'
      ? BIOMETRIC_STORAGE_KEYS.FACE_ENABLED_KEY
      : BIOMETRIC_STORAGE_KEYS.FINGERPRINT_ENABLED_KEY;
  const value = await AsyncStorage.getItem(otherMethodKey);
  return value === 'true';
};

/**
 * Get enabled biometric type from storage
 */
export const getEnabledBiometricTypeFromStorage = async (): Promise<
  'fingerprint' | 'face' | 'both' | null
> => {
  const [fingerprintEnabled, faceEnabled] = await Promise.all([
    isFingerprintEnabledInStorage(),
    isFaceEnabledInStorage(),
  ]);

  if (fingerprintEnabled && faceEnabled) {
    return 'both';
  } else if (fingerprintEnabled) {
    return 'fingerprint';
  } else if (faceEnabled) {
    return 'face';
  }
  return null;
};

/**
 * Get public key from storage
 */
export const getPublicKeyFromStorage = async (): Promise<string | null> => {
  return await AsyncStorage.getItem(BIOMETRIC_STORAGE_KEYS.BIOMETRIC_PUBLIC_KEY);
};

/**
 * Save public key to storage
 */
export const savePublicKeyToStorage = async (publicKey: string): Promise<void> => {
  await AsyncStorage.setItem(BIOMETRIC_STORAGE_KEYS.BIOMETRIC_PUBLIC_KEY, publicKey);
};

/**
 * Remove public key from storage
 */
export const removePublicKeyFromStorage = async (): Promise<void> => {
  await AsyncStorage.removeItem(BIOMETRIC_STORAGE_KEYS.BIOMETRIC_PUBLIC_KEY);
};

// Clean up all biometric storage (when last method is disabled)
export const cleanupBiometricStorage = async (): Promise<void> => {
  await AsyncStorage.removeItem(BIOMETRIC_STORAGE_KEYS.BIOMETRIC_KEY);
  await removePublicKeyFromStorage();
};

// Clean up specific method storage on error
export const cleanupMethodStorage = async (
  methodType: BiometricMethodType,
): Promise<void> => {
  const storageKey = getStorageKey(methodType);
  await AsyncStorage.removeItem(storageKey);
  await AsyncStorage.removeItem(BIOMETRIC_STORAGE_KEYS.BIOMETRIC_KEY);
};

// Save preferred biometric method (for Android when both are available)
export const savePreferredBiometricMethod = async (
  methodType: BiometricMethodType,
): Promise<void> => {
  await AsyncStorage.setItem(
    BIOMETRIC_STORAGE_KEYS.PREFERRED_BIOMETRIC_METHOD,
    methodType,
  );
};

// Get preferred biometric method (for Android when both are available)
export const getPreferredBiometricMethod = async (): Promise<
  BiometricMethodType | null
> => {
  const value = await AsyncStorage.getItem(
    BIOMETRIC_STORAGE_KEYS.PREFERRED_BIOMETRIC_METHOD,
  );
  if (value === 'fingerprint' || value === 'face') {
    return value as BiometricMethodType;
  }
  return null;
};

// Remove preferred biometric method preference
export const removePreferredBiometricMethod = async (): Promise<void> => {
  await AsyncStorage.removeItem(BIOMETRIC_STORAGE_KEYS.PREFERRED_BIOMETRIC_METHOD);
};