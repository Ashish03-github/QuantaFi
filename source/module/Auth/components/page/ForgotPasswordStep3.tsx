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
import {useTheme} from '../../../../hooks';
import {Button, InputBox} from '../../../../components/common';
import {EmailIcon, LockIcon} from '../../../../../assets/icons';
import { IForgotPasswordState } from '.';

interface ForgotPasswordStep3Props {
  handleChangePassword?: (event: GestureResponderEvent) => void;
  setState: (value: React.SetStateAction<IForgotPasswordState>) => void;
  state: IForgotPasswordState;
  loading: boolean;
}

const ForgotPasswordStep3: React.FC<ForgotPasswordStep3Props> = ({
  handleChangePassword,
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
          setState((prevVal: IForgotPasswordState) => ({
            ...prevVal,
            email: {value, error: ''},
          }))
        }
        containerStyle={{marginTop: 20, marginBottom: 15}}
      />
      <InputBox
        label="New Password"
        icon={
          <LockIcon
            color={state.password.error ? Colors.lightRed : Colors.primaryColor}
          />
        }
        secureTextEntry
        placeholder="Enter new password"
        value={state.password.value}
        keyboardType="email-address"
        error={state.password.error}
        onChangeText={value =>
          setState((prevVal: IForgotPasswordState) => ({
            ...prevVal,
            password: {
              value,
              error:
                prevVal.password.error && value.length >= 6
                  ? ''
                  : prevVal.password.error,
            },
          }))
        }
      />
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
          onPress={handleChangePassword}
          disabled={loading}
        />
      </View>
    </Animated.View>
  );
};

export default ForgotPasswordStep3;
