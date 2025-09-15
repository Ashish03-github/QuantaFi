import {View, Text} from 'react-native';
import React, {useEffect} from 'react';
import ExpandableCard from '../../../../components/common/ExpandableCard';
import {LockIcon} from '../../../../../assets/icons';
import {Button, InputBox} from '../../../../components/common';
import {useTheme} from '../../../../hooks';
import useProfileStyle from './useProfileStyle';
import {scale} from '../../../../theme/scale';
import {SCREEN_WIDTH} from '../../../../theme/layout';
import CrashReporter from '../../../../utils/Crashlytics/CrashReporter';

interface IChangePasswordExpandableCard {
  password: any;
  setPassword: any;
  onPress: () => void;
}

const ChangePasswordExpandableCard = ({
  password,
  setPassword,
  onPress,
}: IChangePasswordExpandableCard) => {
  const {Colors} = useTheme();

  useEffect(() => {
    CrashReporter.logEvent('ChangePasswordExpandableCard mounted');
  }, []);

  return (
    <ExpandableCard
      header={'Change Password'}
      leftIcon={<LockIcon color="white" width={19} height={19} />}>
      <InputBox
        label="Current Password"
        secureTextEntry={true}
        placeholder="Enter current password"
        value={password.current_pass.value}
        error={password.current_pass.error}
        onChangeText={text => {
          setPassword(preVal => ({
            ...preVal,
            current_pass: {value: text, error: ''},
          }));
        }}
        subContainerStyle={{
          alignSelf: 'center',
          backgroundColor: Colors.backgroundColor,
          marginTop: 10,
        }}
        icon={
          <LockIcon
            color={
              password.current_pass.error
                ? Colors.lightRed
                : Colors.primaryColor
            }
          />
        }
      />

      <InputBox
        label="New Password"
        secureTextEntry={true}
        placeholder="Enter new password"
        value={password.new_pass.value}
        error={password.new_pass.error}
        onChangeText={text => {
          setPassword(preVal => ({
            ...preVal,
            new_pass: {value: text, error: ''},
          }));
        }}
        subContainerStyle={{
          alignSelf: 'center',
          backgroundColor: Colors.backgroundColor,
          marginTop: 10,
        }}
        icon={
          <LockIcon
            color={
              password.new_pass.error ? Colors.lightRed : Colors.primaryColor
            }
          />
        }
      />

      <Button
        label="Change Password"
        textStyle={{
          color: 'black',
        }}
        withGradient={false}
        onPress={() => {
          CrashReporter.logEvent('Change Password button clicked', {
            currentPassword: password.current_pass.value,
            newPassword: password.new_pass.value,
          });
          try {
            onPress();
          } catch (error) {
            CrashReporter.reportScreenError(
              'ChangePasswordExpandableCard',
              error,
              {
                reason: 'Change password button press failed',
              },
            );
          }
        }}
        style={{
          alignSelf: 'center',
          marginTop: scale(12),
          borderRadius: scale(50),
          width: SCREEN_WIDTH - scale(60),
          backgroundColor: Colors.primaryColor,
        }}
      />
    </ExpandableCard>
  );
};

export default ChangePasswordExpandableCard;
