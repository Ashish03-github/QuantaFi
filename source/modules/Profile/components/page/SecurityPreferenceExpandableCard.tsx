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

    // Check if fingerprint is enabled (face ID is commented out)
    const isAnyEnabled = isFingerprintEnabled; // || isFaceEnabled; // Face ID commented out

    if (!isAnyEnabled) {
      // Enable biometrics - use fingerprint only
      if (isFingerprintAvailable) {
        await enableBiometric('fingerprint');
      } else if (isAvailable) {
        // If biometric is available but we can't determine which type, try fingerprint first
        await enableBiometric('fingerprint');
      }
      // Face ID code commented out
      // } else if (isFaceAvailable) {
      //   await enableBiometric('face');
      // }
      await checkBiometricStatus();
    } else {
      // Disable fingerprint
      if (isFingerprintEnabled) {
        await disableBiometric('fingerprint');
      }
      // Face ID code commented out
      // if (isFaceEnabled) {
      //   await disableBiometric('face');
      // }
      await checkBiometricStatus();
    }
  };

  const handleFingerprintToggle = async () => {
    if (isLoading) return;
    if (!isFingerprintEnabled && !isFingerprintAvailable) {
      return;
    }

    const newState = !isFingerprintEnabled;
    if (newState) {
      const success = await enableBiometric('fingerprint');
      if (success) {
        await checkBiometricStatus();
      }
    } else {
      await disableBiometric('fingerprint');
      await checkBiometricStatus();
    }
  };

  // Face ID toggle handler - commented out
  // const handleFaceToggle = async () => {
  //   if (isLoading) return;

  //   if (!isFaceEnabled && !isFaceAvailable) {
  //     return;
  //   }

  //   const newState = !isFaceEnabled;
  //   if (newState) {
  //     const success = await enableBiometric('face');
  //     if (success) {
  //       await checkBiometricStatus();
  //     }
  //   } else {
  //     await disableBiometric('face');
  //     await checkBiometricStatus();
  //   }
  // };

  // Android: Show single toggle for fingerprint (face ID commented out)
  if (Platform.OS === 'android') {
    const isAnyBiometricEnabled = isFingerprintEnabled; // || isFaceEnabled; // Face ID commented out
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
              Use your device's fingerprint authentication to unlock the app.
              {/* Face ID text commented out: (fingerprint or face) */}
            </Text>
          </View>
          <View style={styles.toogleButtonContainer}>
            {isLoading ? (
              <ActivityIndicator size="small" color="#88E1FA" />
            ) : (
              <SwitchToggle
                testID="biometric-toggle"
                switchOn={isAnyBiometricEnabled}
                onPress={isAvailable ? handleBiometricToggle : () => {}}
                circleColorOff="#002C38"
                circleColorOn="#002C38"
                backgroundColorOn={isAvailable ? "#88E1FA" : "#6C6C6C"}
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

  // iOS: Show fingerprint toggle only (face ID commented out)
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
              onPress={(isAvailable && isFingerprintAvailable) ? handleFingerprintToggle : () => {}}
              circleColorOff="#002C38"
              circleColorOn="#002C38"
              backgroundColorOn={(isAvailable && isFingerprintAvailable) ? "#88E1FA" : "#6C6C6C"}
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

      {/* Face ID UI commented out - keeping code for future use */}
      {/* <View style={[styles.notificationContainer, {marginTop: scale(10)}]}>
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
      </View> */}
    </ExpandableCard>
  );
};

export default SecurityPreferenceExpandableCard;
