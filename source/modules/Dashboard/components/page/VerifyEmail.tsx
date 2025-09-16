import {View, Text, ActivityIndicator} from 'react-native';
import React from 'react';
import {
  Button,
  InputBox,
  SimpleButton,
  useBottomSheetStyles,
} from '../../../../components/common';
import {LockIcon} from '../../../../../assets/icons';
import {useResendCode, useTheme, useVerifyEmail} from '../../../../hooks';
import {useDispatch, useSelector} from 'react-redux';
import {RootState} from '../../../../redux/store';
import {verifyNewUserEmail} from '../../../../redux/reducers/login';

const VerifyEmail = () => {
  const dispatch = useDispatch();
  const [state, setState] = React.useState({code: {value: '', error: ''}});

  const loginReducer = useSelector((state: RootState) => state.loginReducer);
  const {Colors, Layout} = useTheme();
  const {styles} = useBottomSheetStyles();
  const {resendCodeLoading, resendCode} = useResendCode();
  const {verifyEmailLoading, verifyEmail} = useVerifyEmail();

  React.useEffect(() => {
    //console.log(loginReducer);
  }, [loginReducer]);

  const handleVerifyEmail = async () => {
    if (state.code.value.length !== 6) {
      setState(prevVal => ({
        ...prevVal,
        code: {
          value: prevVal.code.value,
          error: 'Please enter valid secure code',
        },
      }));
    } else {
      const data = await verifyEmail({
        otp: state.code.value,
      });
      if (data?.success) {
        dispatch(verifyNewUserEmail(true));
      }
    }
  };

  const handleResendCode = async () => {
    await resendCode({email: ''});
  };

  return (
    <View>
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
        containerStyle={{marginBottom: 10}}
      />
      <SimpleButton
        label="Resend secure code"
        style={[Layout.selfEnd, {marginBottom: 10}]}
        onPress={handleResendCode}
        disabled={resendCodeLoading}
        loading={resendCodeLoading}
      />
      <Text style={styles.smallText}>
        {'Secure code has been sent to your email.\nPlease enter code above.'}
      </Text>

      <View style={[Layout.alignItemSelfCenter, {marginTop: 20}]}>
        <Button
          icon={
            verifyEmailLoading ? (
              <ActivityIndicator size={25} color={Colors.white} />
            ) : (
              'arrowright'
            )
          }
          onPress={handleVerifyEmail}
          disabled={verifyEmailLoading || resendCodeLoading}
        />
      </View>
    </View>
  );
};

export default VerifyEmail;
