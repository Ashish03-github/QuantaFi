import {View, Text, ActivityIndicator} from 'react-native';
import React, {useEffect} from 'react';
import ExpandableCard from '../../../../components/common/ExpandableCard';
import {LockIcon} from '../../../../../assets/icons';
import useProfileStyle from './useProfileStyle';
import SwitchToggle from 'react-native-switch-toggle';
import {scale} from '../../../../theme/scale';
import {ISecurityPreferenceExpandableCard} from '../../types';
import {useFingerprintRegistration} from '../../hooks';

const SecurityPreferenceExpandableCard: React.FC<
  ISecurityPreferenceExpandableCard
> = () => {
  const {styles} = useProfileStyle();
  const {
    isFingerprintEnabled,
    isFaceEnabled,
    isAvailable,
    isLoading,
    enableBiometric,
    disableBiometric,
    checkBiometricStatus,
  } = useFingerprintRegistration();

  // Update biometric status when component mounts
  useEffect(() => {
    checkBiometricStatus();
  }, [checkBiometricStatus]);

  const handleFingerprintToggle = async () => {
    if (isLoading) return; // Prevent multiple simultaneous toggles
    
    const newState = !isFingerprintEnabled;
    if (newState) {
      await enableBiometric('fingerprint');
    } else {
      await disableBiometric('fingerprint');
    }
  };

  const handleFaceToggle = async () => {
    if (isLoading) return; // Prevent multiple simultaneous toggles
    
    const newState = !isFaceEnabled;
    if (newState) {
      await enableBiometric('face');
    } else {
      await disableBiometric('face');
    }
  };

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
              disabled={!isAvailable}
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
              disabled={!isAvailable}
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
