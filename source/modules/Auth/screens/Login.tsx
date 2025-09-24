import {View, Text, Image, ActivityIndicator} from 'react-native';
import React from 'react';
import {
  Button,
  ContentLogin,
  InputBox,
  SimpleButton,
} from '../../../components/common';
import {useTheme} from '../../../hooks';
import {EmailIcon, LockIcon} from '../../../../assets/icons';
import {usePreAuthStyles} from '../components/page';
import {moderateScale, verticalScale} from '../../../theme/scale';
import {useLoginController} from '../controllers/useLoginController';
import {getButtonStyles, isPlatformIos} from '../services/loginHelper';

const LoginScreen = () => {
  const {
    state,
    loading,
    handleEmailChange,
    handlePasswordChange,
    handleLogin,
    signInWithGoogle,
    signInWithApple,
    navigateToForgotPassword,
    navigateToRegister,
  } = useLoginController();

  const {styles} = usePreAuthStyles();
  const {Colors, Layout} = useTheme();

  return (
    <ContentLogin>
      <View style={styles.content}>
        <Image source={Colors.logo} style={styles.logo} />
        <Text testID="screen-heading" style={styles.subheading}>
          {'Log into\nyour account'}
        </Text>
        <InputBox
          testID="email-field"
          label="Email address"
          icon={
            <EmailIcon
              color={state.email.error ? Colors.lightRed : Colors.primaryColor}
            />
          }
          placeholder="Email address"
          value={state.email.value}
          error={state.email.error}
          onChangeText={handleEmailChange}
          containerStyle={{marginTop: 20, marginBottom: 15}}
        />
        <InputBox
          testID="password-field"
          label="Password"
          allowFontScaling={false}
          icon={
            <LockIcon
              color={
                state.password.error ? Colors.lightRed : Colors.primaryColor
              }
            />
          }
          secureTextEntry
          placeholder="Password"
          value={state.password.value}
          error={state.password.error}
          onChangeText={handlePasswordChange}
        />
        <View
          style={[
            Layout.row,
            Layout.alignItemsCenter,
            Layout.justifyContentBetween,
            {marginTop: 20},
          ]}>
          <Button
            testID="login-button"
            icon={
              loading ? (
                <ActivityIndicator
                  testID="login-loading-indicator"
                  size={25}
                  color={Colors.white}
                />
              ) : (
                'arrowright'
              )
            }
            onPress={handleLogin}
            disabled={loading}
          />
          <SimpleButton
            testID="forget-button"
            label="Forgot Password?"
            onPress={navigateToForgotPassword}
          />
        </View>

        <View style={styles.lineContent}>
          <View style={styles.line}></View>
          <Text style={styles.lineText}>OR</Text>
          <View style={styles.line}></View>
        </View>

        <View style={[styles.lineContent, {marginVertical: verticalScale(5)}]}>
          <Button
            testID="sign-in-with-google"
            label="Sign in with Google"
            onPress={signInWithGoogle}
            style={[
              getButtonStyles(
                isPlatformIos(),
                styles.smallButton,
                styles.smallButtonIos,
              ),
              {marginRight: moderateScale(5)},
            ]}
          />
          <Button
            testID="sign-in-with-apple"
            onPress={signInWithApple}
            label="Sign in with Apple ID"
            style={[
              getButtonStyles(
                isPlatformIos(),
                styles.smallButton,
                styles.smallButtonIos,
              ),
            ]}
          />
        </View>
        <SimpleButton
          testID="register-button"
          label="Don't have an account? Register Now"
          style={styles.bottomBtn}
          onPress={navigateToRegister}
        />
      </View>
    </ContentLogin>
  );
};

export default LoginScreen;
