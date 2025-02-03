import {View, Text, Image, GestureResponderEvent} from 'react-native';
import React from 'react';
import usePreAuthStyles from './usePreAuthStyles';
import {useTheme} from '../../../hooks';
import {Button, InputBox} from '../../common';
import {EmailIcon, LockIcon} from '../../../../assets/icons';
import {IForgotPasswordState} from './index.type';
import {returnOnlyNumber} from '../../../utils/validations';

interface ForgotPasswordStep3Props {
  handleChangePassword?: (event: GestureResponderEvent) => void;
  setState: (value: React.SetStateAction<IForgotPasswordState>) => void;
  state: IForgotPasswordState;
}

const ForgotPasswordStep3: React.FC<ForgotPasswordStep3Props> = ({
  handleChangePassword,
  setState,
  state,
}) => {
  const {styles} = usePreAuthStyles();
  const {Colors, Layout} = useTheme();

  return (
    <View style={styles.content}>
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
            email: {value, error: false},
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
        keyboardType="number-pad"
        error={state.password.error}
        onChangeText={value =>
          setState(prevVal => ({
            ...prevVal,
            password: {value, error: false},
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
        <Button icon="arrowright" onPress={handleChangePassword} />
      </View>
    </View>
  );
};

export default ForgotPasswordStep3;
