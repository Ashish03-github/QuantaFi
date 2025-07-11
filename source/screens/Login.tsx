import { View, Text, Image, ActivityIndicator, Alert } from 'react-native';
import React from 'react';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { DrawerNavigation } from '../navigation';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../redux/store';
import { loginUser, loginWithApple, loginWithGoogle } from '../redux/reducers/login/index.action';
import {
  Button,
  ContentLogin,
  InputBox,
  SimpleButton,
} from '../components/common';
import {  useTheme, useToast } from '../hooks';
import { EmailIcon, LockIcon } from '../../assets/icons';
import { usePreAuthStyles } from '../components/pages/PreAuth';
import { validateEmail, validatePassword } from '../utils/validations';

import {
  GoogleSignin,
  isErrorWithCode,
  isSuccessResponse,
  statusCodes,
} from '@react-native-google-signin/google-signin';
import auth from '@react-native-firebase/auth';

import { getFirstAndLastName, isPlatformIos } from '../utils/helper';
import { registerFCMToken } from '../utils/FCMService/FCMToken';
import notifee from '@notifee/react-native';
import { appleAuth } from '@invertase/react-native-apple-authentication';
import { moderateScale, verticalScale } from '../theme/scale';
import AsyncStorage from '@react-native-async-storage/async-storage';

GoogleSignin.configure({
  webClientId: "739922298425-ptddkpd5rt8gg2kqoaf4t87ih2941nk3.apps.googleusercontent.com",
  iosClientId: "739922298425-l0okil2grdcjp7fa4elockg43kkabgkp.apps.googleusercontent.com",
  forceCodeForRefreshToken: true
});

const LoginScreen = () => {
  const dispatch = useDispatch();
  const { showToast } = useToast();

  const navigation = useNavigation<DrawerNavigation>();
  const route: RouteProp<
    { params: { email: string; newUser?: boolean } },
    'params'
  > = useRoute();

  const [state, setState] = React.useState({
    email: { value: '', error: '' },
    password: { value: '', error: '' },
    //email: {value: 'ashishyadav1261@gmail.com', error: ''},
    //password: {value: 'Test@1234', error: ''},
  });

  const { styles } = usePreAuthStyles();
  const { Colors, Layout } = useTheme();
  const loginReducer = useSelector((state: RootState) => state.loginReducer);

  React.useEffect(() => {
    if (route && route.params && route.params.email)
      setState(prevVal => ({
        ...prevVal,
        email: { value: route.params.email, error: '' },
      }));
  }, [route]);

  React.useEffect(() => {
    (async function () {
      await onNotification();
    })();
  }, []);

  async function onNotification() {
    // Request permissions (required for iOS)
    const settings = await notifee.requestPermission();
    let tokenData = await registerFCMToken();
    // console.log("FCM TOKEN =>", tokenData)
  }

  React.useEffect(() => {
    if (
      loginReducer.error &&
      !loginReducer.error.success &&
      loginReducer.error.message
    ) {
      setState(prevVal => ({
        ...prevVal,
        password: {
          value: prevVal.password.value,
          error: loginReducer.error ? loginReducer.error.message : '',
        },
      }));
    }
  }, [loginReducer]);

  const handleLogin = async () => {
    if (!validateEmail(state.email.value)) {
      setState(prevVal => ({
        ...prevVal,
        email: {
          value: prevVal.email.value,
          error: 'Please enter valid email address',
        },
      }));
    } else if (!validatePassword(state.password.value)) {
      setState(prevVal => ({
        ...prevVal,
        password: {
          value: prevVal.password.value,
          error:
            'Password must be at least 8 characters long and must contain at least one numeric, special character, one lowercase letter and one uppercase letter.',
        },
      }));
    } else {
      // navigation.navigate('Welcome');
      dispatch(
        loginUser(
          { email: state.email.value, password: state.password.value },
          false,
        ),
      );
    }
  };

  const signInWithGoogle = async () => {
    // console.log("========= GOOGLE SIGN IN STARTED ============");
    try {
      await GoogleSignin.hasPlayServices();
      const response = await GoogleSignin.signIn();
      if (isSuccessResponse(response)) {
        const googleCredential = auth.GoogleAuthProvider.credential(response.data.idToken);
        // Sign in with the credential
        const userCredential = await auth().signInWithCredential(googleCredential);
        // console.log('fIREBASE USER INFO =>', userCredential.user);
        // console.log("FIREBASE ID TOKEN =>", await userCredential.user.getIdToken())
        if (userCredential?.user?.uid) {
          const { displayName, email } = userCredential.user;
          const { firstName, lastName } = getFirstAndLastName(displayName ?? 'Guest');
          await AsyncStorage.setItem('loginProvider', 'google');
          const confirm = await AsyncStorage.getItem('loginProvider');
          dispatch(loginWithGoogle({ idToken: await userCredential.user.getIdToken(),firstName:firstName, lastName:lastName }, false));
        }
      } else {
        // sign in was cancelled by user
        // console.log('============Error=========');
      }
    } catch (error) {
      if (isErrorWithCode(error)) {
        switch (error.code) {
          case statusCodes.IN_PROGRESS:
            // console.log('============Error1=========');
            // operation (eg. sign in) already in progress
            break;
          case statusCodes.PLAY_SERVICES_NOT_AVAILABLE:
            // console.log('============Error2=========');
            // Android only, play services not available or outdated
            break;
          default:
            // some other error happened
            // console.log('============Error=========\n', error);
        }
      } else {
        // an error that's not related to google sign in occurred
        // console.log('============Error4=========');
      }
    }
  }

  const onAppleButtonPress = async () => {
    try {
      const appleAuthRequestResponse = await appleAuth.performRequest({
        requestedOperation: appleAuth.Operation.LOGIN,
        requestedScopes: [appleAuth.Scope.FULL_NAME, appleAuth.Scope.EMAIL],
      });

      if (!appleAuthRequestResponse.identityToken) {
        throw new Error('Apple Sign-In failed - no identity token returned');
      }

      const { identityToken, nonce, fullName, user, email } = appleAuthRequestResponse;

      // Extract or restore user name
      let firstName = 'Guest';
      let lastName = '';

      if (fullName) {
        const { givenName, familyName } = fullName;

        if (givenName) firstName = givenName;
        if (familyName) lastName = familyName;

        await AsyncStorage.setItem('appleFirstName', firstName);
        await AsyncStorage.setItem('appleLastName', lastName);
      } else {
        const storedFirstName = await AsyncStorage.getItem('appleFirstName');
        const storedLastName = await AsyncStorage.getItem('appleLastName');
        firstName = storedFirstName ?? 'Guest';
        lastName = storedLastName ?? '';
      }

      // // ✅ Show full Apple sign-in response in toast
      // showToast(
      //   "success",
      //   `Apple Sign-In Response:\n${JSON.stringify(appleAuthRequestResponse, null, 2)}`
      // );

      const appleCredential = auth.AppleAuthProvider.credential(identityToken, nonce);
      const firebaseUserCredential = await auth().signInWithCredential(appleCredential);
      const firebaseIdToken = await firebaseUserCredential.user.getIdToken();

      await AsyncStorage.setItem('loginProvider', 'apple');

      dispatch(
        loginWithApple(
          {
            idToken: firebaseIdToken,
            firstName,
            lastName,
          },
          false
        )
      );
    } catch (error) {
      console.error('Apple Sign-In error', error);
      showToast('error', 'Sign-In with Apple ID failed. Please try again on an iOS device.');
    }
  };


  return (
    <ContentLogin>
      <View style={styles.content}>
        <Image source={Colors.logo} style={styles.logo} />
        <Text testID='screen-heading' style={styles.subheading}>{'Log into\nyour account'}</Text>
        <InputBox
          testID='email-field'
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
              email: { value, error: '' },
            }))
          }
          containerStyle={{ marginTop: 20, marginBottom: 15 }}
        />
        <InputBox
          testID='password-field'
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
          onChangeText={value =>
            setState(prevVal => ({
              ...prevVal,
              password: { value, error: '' },
            }))
          }
        />
        <View
          style={[
            Layout.row,
            Layout.alignItemsCenter,
            Layout.justifyContentBetween,
            { marginTop: 20 },
          ]}>
          <Button
            testID='login-button'
            icon={
              loginReducer.loading ? (
                <ActivityIndicator testID='login-loading-indicator' size={25} color={Colors.white} />
              ) : (
                'arrowright'
              )
            }
            onPress={handleLogin}
            disabled={loginReducer.loading}
          />
          <SimpleButton
            testID="forget-button"
            label="Forgot Password?"
            onPress={() => navigation.navigate('ForgotPassword')}
          />
        </View>

        <View style={styles.lineContent}>
          <View style={styles.line}></View>
          <Text style={styles.lineText}>OR</Text>
          <View style={styles.line}></View>
        </View>

        <View
          style={[styles.lineContent, { marginVertical: verticalScale(5) }]}>
          <Button
            testID='sign-in-with-google'
            label="Sign in with Google"
            onPress={signInWithGoogle}
            style={[isPlatformIos() ? styles.smallButtonIos : styles.smallButton, {marginRight:moderateScale(5)}]}
          />
          <Button
            testID='sign-in-with-apple'
            onPress={onAppleButtonPress}
            label="Sign in with Apple ID"
            style={[isPlatformIos() ? styles.smallButtonIos : styles.smallButton]}
          />
        </View>
        <SimpleButton
          testID="register-button"
          label="Don’t have an account? Register Now"
          style={styles.bottomBtn}
          onPress={() => navigation.navigate('Register')}
        />
      </View>
    </ContentLogin>
  );


};

export default LoginScreen;
