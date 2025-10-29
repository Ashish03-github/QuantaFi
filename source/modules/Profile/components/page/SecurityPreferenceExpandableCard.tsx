import {View, Text, Alert} from 'react-native';
import React from 'react';
import ExpandableCard from '../../../../components/common/ExpandableCard';
import {LockIcon} from '../../../../../assets/icons';
import useProfileStyle from './useProfileStyle';
import SwitchToggle from 'react-native-switch-toggle';
import {scale} from '../../../../theme/scale';

import {useSelector} from 'react-redux';
import {RootState} from '../../../../redux/store';
import {ISecurityPreferenceExpandableCard} from '../../types';

const SecurityPreferenceExpandableCard: React.FC<
  ISecurityPreferenceExpandableCard
> = () => {
  const {styles} = useProfileStyle();
  const [securityPref, setSecurityPref] = React.useState<string[]>([]);
  const [isRegistering, setIsRegistering] = React.useState(false);
  const loggedInUser = useSelector((state: RootState) => state.loggedInUser);

  React.useEffect(() => {
    if (!loggedInUser.loading && loggedInUser.user?.userProfile) {
      setSecurityPref(
        (loggedInUser.user.userProfile as any).securityMethods || [],
      );
    }
  }, [loggedInUser]);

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
          <SwitchToggle
            testID="fingerprint-toggle"
            switchOn={
              Array.isArray(securityPref) &&
              securityPref.includes('fingerprint')
            }
            onPress={() => {}}
            circleColorOff="#002C38"
            circleColorOn="#002C38"
            backgroundColorOn="#88E1FA"
            backgroundColorOff="#6C6C6C"
            containerStyle={{
              width: 33,
              height: 20,
              borderRadius: 25,
              padding:
                Array.isArray(securityPref) &&
                securityPref.includes('fingerprint')
                  ? 5
                  : 0,
            }}
            circleStyle={styles.toggleButtonCircle}
          />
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
          <SwitchToggle
            testID="face-toggle"
            circleColorOff="#002C38"
            circleColorOn="#002C38"
            backgroundColorOn="#88E1FA"
            backgroundColorOff="#6C6C6C"
            circleStyle={styles.toggleButtonCircle}
            onPress={() => {}}
            containerStyle={{
              width: 33,
              height: 20,
              borderRadius: 25,
              padding:
                Array.isArray(securityPref) && securityPref.includes('face')
                  ? 5
                  : 0,
            }}
            switchOn={
              Array.isArray(securityPref) && securityPref.includes('face')
            }
          />
        </View>
      </View>
    </ExpandableCard>
  );
};

export default SecurityPreferenceExpandableCard;
