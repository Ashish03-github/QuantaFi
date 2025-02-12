import {
  View,
  Text,
  Image,
  GestureResponderEvent,
  ActivityIndicator,
} from 'react-native';
import Animated, {SlideInRight, SlideOutLeft} from 'react-native-reanimated';
import React from 'react';
import usePreAuthStyles from './usePreAuthStyles';
import {useTheme} from '../../../hooks';
import {Button, InputBox, SimpleButton} from '../../common';
import {EmailIcon, LockIcon} from '../../../../assets/icons';
import {IForgotPasswordState} from './index.type';
import {returnOnlyNumber} from '../../../utils/validations';

interface ForgotPasswordStep2Props {
  handleVerifyCode?: (event: GestureResponderEvent) => void;
  handleResendCode?: (event: GestureResponderEvent) => void;
  setState: (value: React.SetStateAction<IForgotPasswordState>) => void;
  state: IForgotPasswordState;
  loading?: boolean;
}

const ForgotPasswordStep2: React.FC<ForgotPasswordStep2Props> = ({
  handleVerifyCode,
  handleResendCode,
  setState,
  state,
  loading,
}) => {
  const {styles} = usePreAuthStyles();
  const {Colors, Layout} = useTheme();

  return (
    <Animated.View
      style={styles.content}
      entering={SlideInRight.duration(500)}
      exiting={SlideOutLeft.duration(500)}>
      <Image source={Colors.logo} style={styles.logo} />
      <Text style={styles.subheading}>{'Forgot\nPassword?'}</Text>
      <InputBox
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
          icon={
            loading ? (
              <ActivityIndicator size={25} color={Colors.white} />
            ) : (
              'arrowright'
            )
          }
          onPress={handleVerifyCode}
          disabled={loading}
        />
        <SimpleButton
          label="Resend secure code"
          style={styles.bottomBtn}
          onPress={handleResendCode}
          disabled={loading}
        />
      </View>
    </Animated.View>
  );
};

export default ForgotPasswordStep2;
