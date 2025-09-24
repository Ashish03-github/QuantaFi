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

interface ForgotPasswordStep1Props {
  handleVerifyEmail?: (event: GestureResponderEvent) => void;
  setState: (value: React.SetStateAction<IForgotPasswordState>) => void;
  state: IForgotPasswordState;
  loading?: boolean;
}

const ForgotPasswordStep1: React.FC<ForgotPasswordStep1Props> = ({
  handleVerifyEmail,
  setState,
  state,
  loading,
}) => {
  const navigation = useNavigation<DrawerNavigation>();
  const {styles} = usePreAuthStyles();
  const {Colors, Layout} = useTheme();

  return (
    <Animated.View style={styles.content} exiting={SlideOutLeft.duration(500)}>
      <Image source={Colors.logo} style={styles.logo} />
      <Text style={styles.subheading}>{'Forgot\nPassword?'}</Text>
      <InputBox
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

      <View
        style={[
          Layout.row,
          Layout.alignItemsCenter,
          Layout.justifyContentBetween,
          {marginBottom: 20},
        ]}>
        <Button
          icon={
            loading ? (
              <ActivityIndicator size={25} color={Colors.white} />
            ) : (
              'arrowright'
            )
          }
          onPress={handleVerifyEmail}
          disabled={loading}
        />
      </View>

      <SimpleButton
        label="Already have an account? Login Now"
        style={styles.bottomBtn}
        onPress={() => navigation.navigate('Login')}
      />
    </Animated.View>
  );
};

export default ForgotPasswordStep1;
