import {
  View,
  Text,
  Image,
  GestureResponderEvent,
  ActivityIndicator,
} from 'react-native';
import React from 'react';
import {useNavigation} from '@react-navigation/native';
import Animated, {SlideOutLeft} from 'react-native-reanimated';
import {DrawerNavigation} from '../../../../navigation';
import usePreAuthStyles from './usePreAuthStyles';
import {useTheme} from '../../../../hooks';
import {Button, InputBox, SimpleButton} from '../../../../components/common';
import {EmailIcon, LockIcon} from '../../../../../assets/icons';
import { IForgotPasswordState } from '.';

interface RegisterStep2Props {
  handleValidateCode?: (event: GestureResponderEvent) => void;
  handleResendCode?: (event: GestureResponderEvent) => void;
  setState: (value: React.SetStateAction<IForgotPasswordState>) => void;
  state: IForgotPasswordState;
  loading?: boolean;
  testID?: string;
}

const RegisterStep2: React.FC<RegisterStep2Props> = ({
  handleValidateCode,
  handleResendCode,
  setState,
  state,
  loading,
  testID,
}) => {
  const navigation = useNavigation<DrawerNavigation>();
  const {styles} = usePreAuthStyles();
  const {Colors, Layout} = useTheme();

  return (
    <Animated.View
      testID={testID}
      style={styles.content}
      exiting={SlideOutLeft.duration(500)}>
      <Image source={Colors.logo} style={styles.logo} />
      <Text style={styles.subheading}>{'Register\nyour account'}</Text>
      <InputBox
        testID="email-field-step-2"
        editable={false}
        label="Email address"
        icon={
          <EmailIcon
            color={state.email.error ? Colors.lightRed : Colors.primaryColor}
          />
        }
        placeholder="Email address"
        value={state.email.value}
        error={state.email.error}
        onChangeText={value =>
          setState(prevVal => ({
            ...prevVal,
            email: {value, error: ''},
          }))
        }
        containerStyle={{marginTop: 20, marginBottom: 15}}
      />
      <InputBox
        testID="secure-code-field"
        label="Secure Code"
        icon={
          <LockIcon
            color={state.code.error ? Colors.lightRed : Colors.primaryColor}
          />
        }
        placeholder="Enter secure code"
        value={state.code.value}
        // keyboardType="number-pad"
        error={state.code.error}
        onChangeText={value =>
          setState(prevVal => ({
            ...prevVal,
            code: {value: value, error: ''},
          }))
        }
        containerStyle={{marginBottom: 15}}
      />
      <Text style={styles.smallText}>
        {`Secure code has been sent to your email.\nPlease enter code above.`}
      </Text>
      <View
        style={[
          Layout.row,
          Layout.alignItemsCenter,
          Layout.justifyContentBetween,
          {marginTop: 20},
        ]}>
        <Button
          testID="register-button-step-2"
          icon={
            loading ? (
              <ActivityIndicator size={25} color={Colors.white} />
            ) : (
              'arrowright'
            )
          }
          onPress={handleValidateCode}
          disabled={loading}
        />
        <SimpleButton
          testID="resend-code"
          label="Resend secure code"
          style={styles.bottomBtn}
          onPress={handleResendCode}
          disabled={loading}
        />
      </View>
    </Animated.View>
  );
};

export default RegisterStep2;
