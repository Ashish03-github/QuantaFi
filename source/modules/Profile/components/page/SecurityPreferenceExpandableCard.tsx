import {View, Text, ActivityIndicator} from 'react-native';
import React from 'react';
import ExpandableCard from '../../../../components/common/ExpandableCard';
import {LockIcon} from '../../../../../assets/icons';
import useProfileStyle from './useProfileStyle';
import SwitchToggle from 'react-native-switch-toggle';
import {scale} from '../../../../theme/scale';
import {useSelector} from 'react-redux';
import {RootState} from '../../../../redux/store';
import {ISecurityPreferenceExpandableCard} from '../../types';
import {useFingerprintRegistration} from '../../hooks';
import {useTheme} from '../../../../hooks';

const SecurityPreferenceExpandableCard: React.FC<
  ISecurityPreferenceExpandableCard
> = () => {
  const {styles} = useProfileStyle();
  const {Colors} = useTheme();
  const loggedInUser = useSelector((state: RootState) => state.loggedInUser);
  const [securityPref, setSecurityPref] = React.useState<string[]>([]);

  const {
    isFingerprintEnabled,
    isFaceEnabled,
    isAvailable,
    biometricType,
    isLoading,
    enableBiometric,
    disableBiometric,
  } = useFingerprintRegistration();

  // Sync with Redux state
  React.useEffect(() => {
    if (!loggedInUser.loading && loggedInUser.user?.userProfile) {
      const methods =
        (loggedInUser.user.userProfile as any).securityMethods || [];
      setSecurityPref(methods);
    }
  }, [loggedInUser]);

  // Auto-enable fingerprint if available and not already enabled (only once)
  const hasAutoEnabledRef = React.useRef(false);
  React.useEffect(() => {
    const autoEnableIfAvailable = async () => {
      // Prevent auto-enable from running multiple times
      if (hasAutoEnabledRef.current) {
        return;
      }

      if (
        isAvailable &&
        !isLoading &&
        biometricType &&
        !isFingerprintEnabled &&
        !isFaceEnabled &&
        securityPref.length === 0 &&
        !loggedInUser.loading
      ) {
        // Only auto-enable if biometric is fingerprint (TouchID or Fingerprint)
        // Not auto-enabling Face ID as it requires explicit user consent
        const biometricTypeStr = String(biometricType || '');
        const isFingerprintType =
          biometricTypeStr === 'TouchID' ||
          biometricTypeStr === 'Biometrics' ||
          biometricTypeStr === 'Fingerprint';

        if (isFingerprintType) {
          // Mark as attempted to prevent multiple prompts
          hasAutoEnabledRef.current = true;
          
          // Small delay to avoid interrupting initial render
          setTimeout(async () => {
            try {
              const success = await enableBiometric('fingerprint');
              if (!success) {
                // User cancelled or error occurred, allow future manual enable
                hasAutoEnabledRef.current = false;
              }
            } catch (error) {
              // On error, allow future attempts
              hasAutoEnabledRef.current = false;
            }
          }, 1500);
        }
      }
    };

    autoEnableIfAvailable();
  }, [
    isAvailable,
    isLoading,
    biometricType,
    isFingerprintEnabled,
    isFaceEnabled,
    securityPref.length,
    loggedInUser.loading,
    enableBiometric,
  ]);

  const handleFingerprintToggle = async () => {
    const isCurrentlyEnabled = Array.isArray(securityPref) &&
      securityPref.includes('fingerprint');

    if (isCurrentlyEnabled) {
      // Disable fingerprint
      await disableBiometric('fingerprint');
    } else {
      // Enable fingerprint - this will trigger registration/authentication
      await enableBiometric('fingerprint');
    }
  };

  const handleFaceToggle = async () => {
    const isCurrentlyEnabled = Array.isArray(securityPref) &&
      securityPref.includes('face');

    if (isCurrentlyEnabled) {
      // Disable face unlock
      await disableBiometric('face');
    } else {
      // Enable face unlock - this will trigger registration/authentication
      await enableBiometric('face');
    }
  };

  // Determine if fingerprint toggle should be on
  const isFingerprintOn =
    Array.isArray(securityPref) && securityPref.includes('fingerprint');

  // Determine if face toggle should be on
  const isFaceOn =
    Array.isArray(securityPref) && securityPref.includes('face');

  // Don't show the card if biometrics are not available and not loading
  if (!isAvailable && !isLoading) {
    return null;
  }

  return (
    <ExpandableCard
      isExpandable={true}
      header={'Biometric Authentication'}
      leftIcon={<LockIcon color="white" width={19} height={19} />}>
      {/* Fingerprint Authentication */}
      {(biometricType === 'TouchID' ||
        biometricType === 'Biometrics' ||
        (biometricType !== null && String(biometricType).includes('Fingerprint')) ||
        (biometricType !== null && String(biometricType).toLowerCase().includes('touch'))) ? (
        <View style={styles.notificationContainer}>
          <View style={styles.notificationItemContainer}>
            <Text style={styles.notificationPreferenceHeadingText}>
              Fingerprint Authentication
            </Text>
            <Text style={styles.notificationPreferenceBodyText}>
              Use your fingerprint to unlock the app.
            </Text>
          </View>
          <View style={styles.toogleButtonContainer}>
            {isLoading ? (
              <ActivityIndicator
                size="small"
                color={Colors.primaryColor || '#88E1FA'}
              />
            ) : (
              <SwitchToggle
                testID="fingerprint-toggle"
                switchOn={isFingerprintOn}
                onPress={isLoading || !isAvailable ? () => {} : handleFingerprintToggle}
                circleColorOff="#002C38"
                circleColorOn="#002C38"
                backgroundColorOn="#88E1FA"
                backgroundColorOff="#6C6C6C"
                containerStyle={{
                  width: 33,
                  height: 20,
                  borderRadius: 25,
                  padding: isFingerprintOn ? 5 : 0,
                  opacity: isLoading || !isAvailable ? 0.5 : 1,
                }}
                circleStyle={styles.toggleButtonCircle}
              />
            )}
          </View>
        </View>
      ) : null}

      {/* Face Authentication */}
      {(biometricType === 'FaceID' || 
        (biometricType !== null && String(biometricType).toLowerCase().includes('face'))) ? (
        <View
          style={[
            styles.notificationContainer,
            {
              marginTop:
                biometricType === 'TouchID' ||
                biometricType === 'Biometrics' ||
                (biometricType !== null && (
                  String(biometricType).includes('Fingerprint') ||
                  String(biometricType).toLowerCase().includes('touch')
                ))
                  ? scale(10)
                  : 0,
            },
          ]}>
          <View style={styles.notificationItemContainer}>
            <Text style={styles.notificationPreferenceHeadingText}>
              Face Authentication
            </Text>
            <Text style={styles.notificationPreferenceBodyText}>
              Use facial recognition to unlock the app.
            </Text>
          </View>
          <View style={styles.toogleButtonContainer}>
            {isLoading ? (
              <ActivityIndicator
                size="small"
                color={Colors.primaryColor || '#88E1FA'}
              />
            ) : (
              <SwitchToggle
                testID="face-toggle"
                circleColorOff="#002C38"
                circleColorOn="#002C38"
                backgroundColorOn="#88E1FA"
                backgroundColorOff="#6C6C6C"
                circleStyle={styles.toggleButtonCircle}
                onPress={isLoading || !isAvailable ? () => {} : handleFaceToggle}
                containerStyle={{
                  width: 33,
                  height: 20,
                  borderRadius: 25,
                  padding: isFaceOn ? 5 : 0,
                  opacity: isLoading || !isAvailable ? 0.5 : 1,
                }}
                switchOn={isFaceOn}
              />
            )}
          </View>
        </View>
      ) : null}

      {/* Show loading message */}
      {isLoading && (
        <View style={{marginTop: scale(10)}}>
          <Text style={styles.notificationPreferenceBodyText}>
            {isFingerprintOn || isFaceOn ? 'Disabling...' : 'Enabling...'}
          </Text>
        </View>
      )}

      {/* Show availability message if not available */}
      {!isAvailable && !isLoading && (
        <View style={{marginTop: scale(10)}}>
          <Text style={styles.notificationPreferenceBodyText}>
            Biometric authentication is not available on this device.
          </Text>
        </View>
      )}
    </ExpandableCard>
  );
};

export default SecurityPreferenceExpandableCard;
