import {useState, useEffect, useCallback} from 'react';
import ReactNativeBiometrics, {BiometryType} from 'react-native-biometrics';
import {useSelector, useDispatch} from 'react-redux';
import {RootState} from '../../../redux/store';
import AsyncStorage from '@react-native-async-storage/async-storage';
import useApi from '../../../hooks/useApi';
import useToast from '../../../hooks/useToast';
import {getLoggedinUserDetails} from '../../../redux/reducers/user/index.actions';
import {ISecurityPreferenceResponse} from '../../../hooks/index.type';
import CrashReporter from '../../../utils/crashlytics/CrashReporter';

const BIOMETRIC_KEY = '@biometric_enabled';
const BIOMETRIC_PUBLIC_KEY = '@biometric_public_key';

const rnBiometrics = new ReactNativeBiometrics({
  allowDeviceCredentials: false,
});

interface BiometricStatus {
  isFingerprintEnabled: boolean;
  isFaceEnabled: boolean;
  isAvailable: boolean;
  biometricType: BiometryType | null;
  isLoading: boolean;
}

const useFingerprintRegistration = () => {
  const dispatch = useDispatch();
  const loggedInUser = useSelector((state: RootState) => state.loggedInUser);
  const {showToast} = useToast();
  const {loading: updateLoading, makeApiCall} = useApi({
    url: '/auth/profile',
    method: 'PUT',
  });

  const [status, setStatus] = useState<BiometricStatus>({
    isFingerprintEnabled: false,
    isFaceEnabled: false,
    isAvailable: false,
    biometricType: null,
    isLoading: true,
  });

  // Check biometric availability and current status
  const checkBiometricStatus = useCallback(async () => {
    try {
      setStatus(prev => ({...prev, isLoading: true}));

      // Check if biometric sensor is available
      let available = false;
      let biometryType: BiometryType | null = null;

      try {
        const result = await rnBiometrics.isSensorAvailable();
        available = result.available;
        biometryType = result.biometryType || null;
      } catch (sensorError: any) {
        // Native module might not be available in some environments (web, certain emulators)
        console.warn('Biometric sensor check failed (may not be available in this environment):', sensorError?.message || sensorError);
        
        // If it's a module not found error or similar, treat as unavailable
        if (
          sensorError?.message?.includes('module') ||
          sensorError?.message?.includes('Native') ||
          sensorError?.code === 'MODULE_NOT_FOUND'
        ) {
          available = false;
          biometryType = null;
        } else {
          // Re-throw if it's a different error
          throw sensorError;
        }
      }
      
      if (!available) {
        setStatus({
          isFingerprintEnabled: false,
          isFaceEnabled: false,
          isAvailable: false,
          biometricType: null,
          isLoading: false,
        });
        return;
      }

      // Check stored biometric preference
      const [storedEnabled, publicKey, securityMethods] = await Promise.all([
        AsyncStorage.getItem(BIOMETRIC_KEY),
        AsyncStorage.getItem(BIOMETRIC_PUBLIC_KEY),
        Promise.resolve(
          (loggedInUser.user?.userProfile as any)?.securityMethods || [],
        ),
      ]);

      const isFingerprintEnabled =
        storedEnabled === 'true' &&
        !!publicKey &&
        (securityMethods.includes('fingerprint') ||
          securityMethods.includes('face'));

      // Determine which specific method is enabled
      const isFingerprintOnly = securityMethods.includes('fingerprint');
      const isFaceOnly = securityMethods.includes('face');

      setStatus({
        isFingerprintEnabled: isFingerprintEnabled && isFingerprintOnly,
        isFaceEnabled: isFingerprintEnabled && isFaceOnly,
        isAvailable: available,
        biometricType: biometryType,
        isLoading: false,
      });
    } catch (error: any) {
      console.error('Error checking biometric status:', error);
      
      // Only report to crashlytics if it's not a known "module not available" scenario
      if (
        !error?.message?.includes('module') &&
        !error?.message?.includes('Native') &&
        error?.code !== 'MODULE_NOT_FOUND'
      ) {
        CrashReporter.reportScreenError(error, {
          screen: 'useFingerprintRegistration',
          reason: 'Failed to check biometric status',
          errorMessage: error?.message,
          errorCode: error?.code,
        });
      }
      
      setStatus({
        isFingerprintEnabled: false,
        isFaceEnabled: false,
        isAvailable: false,
        biometricType: null,
        isLoading: false,
      });
    }
  }, [loggedInUser]);

  useEffect(() => {
    checkBiometricStatus();
  }, [checkBiometricStatus]);

  // Update security methods in backend
  const updateSecurityMethods = async (
    methods: string[],
    methodType: 'fingerprint' | 'face',
  ) => {
    try {
      const currentMethods =
        (loggedInUser.user?.userProfile as any)?.securityMethods || [];
      
      // Remove the method type if disabling, add if enabling
      let updatedMethods: string[];
      if (methods.includes(methodType)) {
        // Enabling - add method if not already present
        updatedMethods = currentMethods.includes(methodType)
          ? currentMethods
          : [...currentMethods, methodType];
      } else {
        // Disabling - remove method
        updatedMethods = currentMethods.filter((m: string) => m !== methodType);
      }

      const {response, error} = await makeApiCall<
        {securityMethods: string[]},
        ISecurityPreferenceResponse
      >({
        securityMethods: updatedMethods,
      });

      if (response?.success) {
        // Refresh user profile to get updated security methods
        dispatch(getLoggedinUserDetails());
        return true;
      }

      if (error) {
        showToast('error', error.message || 'Failed to update security preferences');
      }
      return false;
    } catch (error: any) {
      console.error('Error updating security methods:', error);
      CrashReporter.reportScreenError(error, {
        screen: 'useFingerprintRegistration',
        reason: 'Failed to update security methods',
      });
      showToast('error', 'Failed to update security preferences');
      return false;
    }
  };

  // Enable biometric authentication (fingerprint or face)
  const enableBiometric = async (
    methodType: 'fingerprint' | 'face',
  ): Promise<boolean> => {
    try {
      if (!status.isAvailable) {
        showToast('error', 'Biometric authentication is not available on this device');
        return false;
      }

      // Check if keys already exist in storage
      const existingPublicKey = await AsyncStorage.getItem(BIOMETRIC_PUBLIC_KEY);
      let keysCreated = false;
      let publicKey = existingPublicKey;

      // Create keys if they don't exist
      if (!existingPublicKey) {
        try {
          const result = await rnBiometrics.createKeys();
          
          if (!result?.publicKey) {
            showToast('error', 'Failed to create biometric keys');
            return false;
          }

          await AsyncStorage.setItem(BIOMETRIC_PUBLIC_KEY, result.publicKey);
          publicKey = result.publicKey;
          keysCreated = true;
        } catch (createError: any) {
          console.error('Error creating biometric keys:', createError);
          
          // Handle specific error cases
          if (
            createError?.message?.includes('module') ||
            createError?.message?.includes('Native') ||
            createError?.code === 'MODULE_NOT_FOUND'
          ) {
            showToast('error', 'Biometric authentication is not available in this environment');
          } else {
            showToast('error', 'Failed to set up biometric authentication');
          }
          return false;
        }
      } else {
        // Keys already exist, verify they're still valid by attempting authentication
        keysCreated = false; // Keys were created previously, not in this session
      }

      // Authenticate user to register/enable biometric
      let success = false;
      try {
        const promptResult = await rnBiometrics.simplePrompt({
          promptMessage: `Enable ${methodType === 'fingerprint' ? 'Fingerprint' : 'Face'} Authentication`,
          fallbackPromptMessage: 'Use passcode',
        });
        success = promptResult.success;
      } catch (promptError: any) {
        console.error('Error in biometric prompt:', promptError);
        
        // If user cancelled, that's fine - don't treat as error
        if (
          promptError?.message?.includes('UserCancel') ||
          promptError?.message?.includes('cancel') ||
          promptError?.code === 'USER_CANCEL'
        ) {
          success = false;
        } else {
          // Re-throw other errors
          throw promptError;
        }
      }

      if (!success) {
        // User cancelled or authentication failed
        if (keysCreated) {
          // Clean up keys if we just created them and user cancelled
          try {
            await rnBiometrics.deleteKeys();
            await AsyncStorage.removeItem(BIOMETRIC_PUBLIC_KEY);
          } catch (cleanupError: any) {
            // Don't show error if module is not available
            if (
              !cleanupError?.message?.includes('module') &&
              !cleanupError?.message?.includes('Native') &&
              cleanupError?.code !== 'MODULE_NOT_FOUND'
            ) {
              console.error('Error cleaning up keys after cancellation:', cleanupError);
            }
          }
        }
        return false;
      }

      // Store enabled status
      await AsyncStorage.setItem(BIOMETRIC_KEY, 'true');

      // Update backend with security method
      const updateSuccess = await updateSecurityMethods(
        [methodType],
        methodType,
      );

      if (updateSuccess) {
        showToast(
          'success',
          `${methodType === 'fingerprint' ? 'Fingerprint' : 'Face'} authentication enabled`,
        );
        await checkBiometricStatus();
        return true;
      }

      // If backend update fails, clean up local storage
      await AsyncStorage.removeItem(BIOMETRIC_KEY);
      try {
        await rnBiometrics.deleteKeys();
      } catch (deleteError: any) {
        // Ignore errors if module not available
        if (
          !deleteError?.message?.includes('module') &&
          !deleteError?.message?.includes('Native') &&
          deleteError?.code !== 'MODULE_NOT_FOUND'
        ) {
          console.error('Error deleting keys:', deleteError);
        }
      }
      await AsyncStorage.removeItem(BIOMETRIC_PUBLIC_KEY);
      
      return false;
    } catch (error: any) {
      console.error('Error enabling biometric:', error);
      CrashReporter.reportScreenError(error, {
        screen: 'useFingerprintRegistration',
        reason: 'Failed to enable biometric',
        method: methodType,
      });
      
      // Clean up on error
      try {
        await AsyncStorage.removeItem(BIOMETRIC_KEY);
        try {
          await rnBiometrics.deleteKeys();
        } catch (deleteError: any) {
          // Ignore errors if module not available
          if (
            !deleteError?.message?.includes('module') &&
            !deleteError?.message?.includes('Native') &&
            deleteError?.code !== 'MODULE_NOT_FOUND'
          ) {
            console.error('Error deleting keys during cleanup:', deleteError);
          }
        }
        await AsyncStorage.removeItem(BIOMETRIC_PUBLIC_KEY);
      } catch (cleanupError: any) {
        console.error('Error cleaning up:', cleanupError);
      }

      showToast(
        'error',
        `Failed to enable ${methodType === 'fingerprint' ? 'fingerprint' : 'face'} authentication`,
      );
      return false;
    }
  };

  // Disable biometric authentication
  const disableBiometric = async (
    methodType: 'fingerprint' | 'face',
  ): Promise<boolean> => {
    try {
      // Check if this is the last enabled method
      const securityMethods =
        (loggedInUser.user?.userProfile as any)?.securityMethods || [];
      const otherMethod =
        methodType === 'fingerprint' ? 'face' : 'fingerprint';
      const hasOtherMethod = securityMethods.includes(otherMethod);

      // Update backend first
      const updateSuccess = await updateSecurityMethods([], methodType);

      if (!updateSuccess) {
        showToast('error', 'Failed to update security preferences');
        return false;
      }

      // If this is the last method, clean up local storage
      if (!hasOtherMethod) {
        await AsyncStorage.removeItem(BIOMETRIC_KEY);
        try {
          await rnBiometrics.deleteKeys();
        } catch (deleteError: any) {
          // Ignore errors if module not available
          if (
            !deleteError?.message?.includes('module') &&
            !deleteError?.message?.includes('Native') &&
            deleteError?.code !== 'MODULE_NOT_FOUND'
          ) {
            console.error('Error deleting keys during disable:', deleteError);
          }
        }
        await AsyncStorage.removeItem(BIOMETRIC_PUBLIC_KEY);
      }

      showToast(
        'success',
        `${methodType === 'fingerprint' ? 'Fingerprint' : 'Face'} authentication disabled`,
      );
      
      await checkBiometricStatus();
      return true;
    } catch (error: any) {
      console.error('Error disabling biometric:', error);
      CrashReporter.reportScreenError(error, {
        screen: 'useFingerprintRegistration',
        reason: 'Failed to disable biometric',
        method: methodType,
      });
      showToast(
        'error',
        `Failed to disable ${methodType === 'fingerprint' ? 'fingerprint' : 'face'} authentication`,
      );
      return false;
    }
  };

  // Authenticate with biometrics (for app unlock)
  const authenticateWithBiometrics = async (): Promise<boolean> => {
    try {
      if (!status.isAvailable) {
        return true; // Allow access if biometrics not available
      }

      const publicKey = await AsyncStorage.getItem(BIOMETRIC_PUBLIC_KEY);
      if (!publicKey) {
        return true; // No keys stored, allow access
      }

      try {
        const result = await rnBiometrics.simplePrompt({
          promptMessage: 'Authenticate to access QuantaFI',
          fallbackPromptMessage: 'Use passcode',
        });
        return result.success;
      } catch (promptError: any) {
        // Handle specific error cases
        if (
          promptError?.message?.includes('module') ||
          promptError?.message?.includes('Native') ||
          promptError?.code === 'MODULE_NOT_FOUND'
        ) {
          // Native module not available, allow access (graceful degradation)
          console.warn('Biometric module not available, allowing access');
          return true;
        }
        
        // Re-throw other errors to be handled by outer catch
        throw promptError;
      }
    } catch (error: any) {
      console.error('Error authenticating with biometrics:', error);
      
      // Only report non-module errors to crashlytics
      if (
        !error?.message?.includes('module') &&
        !error?.message?.includes('Native') &&
        error?.code !== 'MODULE_NOT_FOUND'
      ) {
        CrashReporter.reportScreenError(error, {
          screen: 'useFingerprintRegistration',
          reason: 'Failed to authenticate with biometrics',
          errorMessage: error?.message,
          errorCode: error?.code,
        });
      }
      
      // On error, allow access (graceful degradation)
      return true;
    }
  };

  // Check if any biometric is enabled (for BiometricAuthGuard)
  const isAnyBiometricEnabled = (): boolean => {
    return status.isFingerprintEnabled || status.isFaceEnabled;
  };

  return {
    isFingerprintEnabled: status.isFingerprintEnabled,
    isFaceEnabled: status.isFaceEnabled,
    isAvailable: status.isAvailable,
    biometricType: status.biometricType,
    isLoading: status.isLoading || updateLoading,
    enableBiometric,
    disableBiometric,
    enableFingerprint: () => enableBiometric('fingerprint'),
    disableFingerprint: () => disableBiometric('fingerprint'),
    enableFace: () => enableBiometric('face'),
    disableFace: () => disableBiometric('face'),
    authenticateWithBiometrics,
    isAnyBiometricEnabled,
    checkBiometricStatus,
  };
};

export default useFingerprintRegistration;

