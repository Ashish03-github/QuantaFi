import {View, Text, ActivityIndicator, Platform} from 'react-native';
import React, {useEffect} from 'react';
import ExpandableCard from '../../../../components/common/ExpandableCard';
import {LockIcon} from '../../../../../assets/icons';
import useProfileStyle from './useProfileStyle';
import SwitchToggle from 'react-native-switch-toggle';
import {scale} from '../../../../theme/scale';
import {ISecurityPreferenceExpandableCard} from '../../types';
import {useBiometricAuthentication} from '../../hooks';

const SecurityPreferenceExpandableCard: React.FC<
  ISecurityPreferenceExpandableCard
> = () => {
  const {styles} = useProfileStyle();
  const {
    isFingerprintEnabled,
    isFaceEnabled,
    isAvailable,
    isFingerprintAvailable,
    isFaceAvailable,
    isLoading,
    enableBiometric,
    disableBiometric,
    checkBiometricStatus,
  } = useBiometricAuthentication();

  // Update biometric status when component mounts
  useEffect(() => {
    checkBiometricStatus();
  }, [checkBiometricStatus]);

  const handleBiometricToggle = async () => {
    if (isLoading) return;

    // Check if any biometric is enabled
    const isAnyEnabled = isFingerprintEnabled || isFaceEnabled;

    if (!isAnyEnabled) {
      // Enable biometrics - use whichever is available (Android will use default)
      if (isFingerprintAvailable) {
        await enableBiometric('fingerprint');
      } else if (isFaceAvailable) {
        await enableBiometric('face');
      } else if (isAvailable) {
        // If biometric is available but we can't determine which type, try fingerprint first
        await enableBiometric('fingerprint');
      }
      await checkBiometricStatus();
    } else {
      // Disable all biometrics
      if (isFingerprintEnabled) {
        await disableBiometric('fingerprint');
      }
      if (isFaceEnabled) {
        await disableBiometric('face');
      }
      await checkBiometricStatus();
    }
  };

  const handleFingerprintToggle = async () => {
    if (isLoading) return;
    // Don't allow enabling if fingerprint is not available on device
    if (!isFingerprintEnabled && !isFingerprintAvailable) {
      return;
    }

    const newState = !isFingerprintEnabled;
    if (newState) {
      // Enable fingerprint authentication - this will verify enrollment
      // On iOS, both can be enabled (no mutual exclusivity)
      const success = await enableBiometric('fingerprint');
      if (success) {
        await checkBiometricStatus();
      }
    } else {
      await disableBiometric('fingerprint');
      await checkBiometricStatus();
    }
  };

  const handleFaceToggle = async () => {
    if (isLoading) return;

    if (!isFaceEnabled && !isFaceAvailable) {
      return;
    }

    const newState = !isFaceEnabled;
    if (newState) {
      // Enable face authentication - this will verify enrollment
      // On iOS, both can be enabled (no mutual exclusivity)
      const success = await enableBiometric('face');
      if (success) {
        await checkBiometricStatus();
      }
    } else {
      await disableBiometric('face');
      await checkBiometricStatus();
    }
  };

  // Android: Show single toggle for biometrics
  if (Platform.OS === 'android') {
    const isAnyBiometricEnabled = isFingerprintEnabled || isFaceEnabled;
    return (
      <ExpandableCard
        isExpandable={true}
        header={'Biometric Authentication'}
        leftIcon={<LockIcon color="white" width={19} height={19} />}>
        <View style={styles.notificationContainer}>
          <View style={styles.notificationItemContainer}>
            <Text style={styles.notificationPreferenceHeadingText}>
              Enable Biometrics
            </Text>
            <Text style={styles.notificationPreferenceBodyText}>
              Use your device's default biometric authentication (fingerprint or
              face) to unlock the app.
            </Text>
          </View>
          <View style={styles.toogleButtonContainer}>
            {isLoading ? (
              <ActivityIndicator size="small" color="#88E1FA" />
            ) : (
              <SwitchToggle
                testID="biometric-toggle"
                switchOn={isAnyBiometricEnabled}
                onPress={handleBiometricToggle}
                disabled={!isAvailable}
                circleColorOff="#002C38"
                circleColorOn="#002C38"
                backgroundColorOn="#88E1FA"
                backgroundColorOff="#6C6C6C"
                containerStyle={{
                  width: 33,
                  height: 20,
                  borderRadius: 25,
                  padding: isAnyBiometricEnabled ? 5 : 0,
                }}
                circleStyle={styles.toggleButtonCircle}
              />
            )}
          </View>
        </View>
      </ExpandableCard>
    );
  }

  // iOS: Show both toggles, allow both to be enabled
  return (
    <ExpandableCard
      isExpandable={true}
      header={'Biometric Authentication'}
      leftIcon={<LockIcon color="white" width={19} height={19} />}>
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
            <ActivityIndicator size="small" color="#88E1FA" />
          ) : (
            <SwitchToggle
              testID="fingerprint-toggle"
              switchOn={isFingerprintEnabled}
              onPress={handleFingerprintToggle}
              disabled={!isAvailable || !isFingerprintAvailable}
              circleColorOff="#002C38"
              circleColorOn="#002C38"
              backgroundColorOn="#88E1FA"
              backgroundColorOff="#6C6C6C"
              containerStyle={{
                width: 33,
                height: 20,
                borderRadius: 25,
                padding: isFingerprintEnabled ? 5 : 0,
              }}
              circleStyle={styles.toggleButtonCircle}
            />
          )}
        </View>
      </View>

      <View style={[styles.notificationContainer, {marginTop: scale(10)}]}>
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
            <ActivityIndicator size="small" color="#88E1FA" />
          ) : (
            <SwitchToggle
              testID="face-toggle"
              circleColorOff="#002C38"
              circleColorOn="#002C38"
              backgroundColorOn="#88E1FA"
              backgroundColorOff="#6C6C6C"
              circleStyle={styles.toggleButtonCircle}
              onPress={handleFaceToggle}
              disabled={!isAvailable || !isFaceAvailable}
              containerStyle={{
                width: 33,
                height: 20,
                borderRadius: 25,
                padding: isFaceEnabled ? 5 : 0,
              }}
              switchOn={isFaceEnabled}
            />
          )}
        </View>
      </View>
    </ExpandableCard>
  );
};

export default SecurityPreferenceExpandableCard;
