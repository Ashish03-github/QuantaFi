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
import {DrawerNavigation} from '../../../navigation';
import usePreAuthStyles from './usePreAuthStyles';
import {useTheme} from '../../../hooks';
import {Button, InputBox, SimpleButton} from '../../common';
import {EmailIcon, LockIcon} from '../../../../assets/icons';
import {IForgotPasswordState} from './index.type';

interface RegisterStep1Props {
  handleRegister?: (event: GestureResponderEvent) => void;
  setState: (value: React.SetStateAction<IForgotPasswordState>) => void;
  state: IForgotPasswordState;
  loading?: boolean;
}

const RegisterStep1: React.FC<RegisterStep1Props> = ({
  handleRegister,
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
      <Text style={styles.subheading}>{'Register\nyour account'}</Text>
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
      <InputBox
        label="Password"
        icon={
          <LockIcon
            color={state.password.error ? Colors.lightRed : Colors.primaryColor}
          />
        }
        secureTextEntry
        placeholder="Password"
        value={state.password.value}
        error={state.password.error}
        onChangeText={value =>
          setState(prevVal => ({
            ...prevVal,
            password: {value, error: ''},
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
          onPress={handleRegister}
          disabled={loading}
        />
      </View>

      <View style={styles.lineContent}>
        {/* <View style={styles.line}></View>
        <Text style={styles.lineText}>OR</Text>
        <View style={styles.line}></View> */}
      </View>

      {/* <View style={[styles.lineContent, Layout.flexWrap, {marginVertical: 5}]}>
        <Button
          label="Sign in with Google"
          style={[styles.smallButton, {marginRight: 10}]}
        />
        <Button label="Sign in with Apple ID" style={styles.smallButton} />
      </View> */}
      <SimpleButton
        label="Already have an account? Login Now"
        style={styles.bottomBtn}
        onPress={() => navigation.navigate('Login')}
      />
    </Animated.View>
  );
};

export default RegisterStep1;
