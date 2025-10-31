import {View, Text} from 'react-native';
import React from 'react';
import ExpandableCard from '../../../../components/common/ExpandableCard';
import {LockIcon} from '../../../../../assets/icons';
import useProfileStyle from './useProfileStyle';
import SwitchToggle from 'react-native-switch-toggle';
import {scale} from '../../../../theme/scale';
import {useFingerprintRegistration} from '../../hooks';

const FingerprintExpandableCard: React.FC = () => {
  const {styles} = useProfileStyle();
  const {
    isFingerprintEnabled,
    isLoading,
    isAvailable,
    biometricType,
    enableFingerprint,
    disableFingerprint,
  } = useFingerprintRegistration();

  const handleToggle = async () => {
    if (isFingerprintEnabled) {
      await disableFingerprint();
    } else {
      await enableFingerprint();
    }
  };

  // Don't show the card if biometrics are not available and not loading
  if (!isAvailable && !isLoading) {
    return null;
  }

  return (
    <ExpandableCard
      expandedContent
      header="Fingerprint Authentication"
      leftIcon={<LockIcon color="white" width={19} height={19} />}>
      <View style={styles.notificationContainer}>
        <View style={styles.notificationItemContainer}>
          <Text style={styles.notificationPreferenceHeadingText}>
            Enable {biometricType || 'Fingerprint'}
          </Text>
          {isAvailable && (
            <Text style={styles.notificationPreferenceBodyText}>
              Secure your app with {biometricType?.toLowerCase() || 'biometric'} authentication
            </Text>
          )}
        </View>
        <View style={styles.toogleButtonContainer}>
          <SwitchToggle
            testID="fingerprint-toggle"
            switchOn={isFingerprintEnabled}
            onPress={handleToggle}
            disabled={isLoading || !isAvailable}
            circleColorOff="#002C38"
            circleColorOn="#002C38"
            backgroundColorOn="#88E1FA"
            backgroundColorOff="#6C6C6C"
            containerStyle={{
              width: 33,
              height: 20,
              borderRadius: 25,
              padding: isFingerprintEnabled ? 5 : 0,
              opacity: isLoading || !isAvailable ? 0.5 : 1,
            }}
            circleStyle={styles.toggleButtonCircle}
          />
        </View>
      </View>
      {isLoading && (
        <View style={{marginTop: scale(10)}}>
          <Text style={styles.notificationPreferenceBodyText}>
            {isFingerprintEnabled ? 'Disabling...' : 'Enabling...'}
          </Text>
        </View>
      )}
    </ExpandableCard>
  );
};

export default FingerprintExpandableCard;
