import {
  View,
  Text,
  Image,
  GestureResponderEvent,
  ActivityIndicator,
  Alert,
} from 'react-native';
import React from 'react';
import {useNavigation} from '@react-navigation/native';
import Animated, {SlideOutLeft} from 'react-native-reanimated';
import {DrawerNavigation} from '../../../navigation';
import usePreAuthStyles from './usePreAuthStyles';
import {useSaveProfileInfo, useTheme, useToast} from '../../../hooks';
import {Button, InputBox, SimpleButton} from '../../common';
import {EmailIcon, LockIcon} from '../../../../assets/icons';
import {IForgotPasswordState} from './index.type';
import { GoogleSignin, isErrorWithCode, isSuccessResponse, statusCodes } from '@react-native-google-signin/google-signin';
import { useSignInWithGoogle } from '../../../hooks';
import auth, { FirebaseAuthTypes } from '@react-native-firebase/auth';
import { useDispatch } from 'react-redux';
import { loginWithApple, loginWithGoogle } from '../../../redux/reducers/login/index.action';
import { getFirstAndLastName, isPlatformIos } from '../../../utils/helper';
import appleAuth, { AppleRequestOperation, AppleRequestScope } from '@invertase/react-native-apple-authentication';
import { moderateScale } from '../../../theme/scale';
import { getLoggedinUserDetails } from '../../../redux/reducers/user/index.actions';
import AsyncStorage from '@react-native-async-storage/async-storage';


interface RegisterStep1Props {
  handleRegister?: (event: GestureResponderEvent) => void;
  setState: (value: React.SetStateAction<IForgotPasswordState>) => void;
  state: IForgotPasswordState;
  loading?: boolean;
  testID?:string;
}

const RegisterStep1: React.FC<RegisterStep1Props> = ({
  handleRegister,
  setState,
  state,
  loading,
  testID
}) => {
  const navigation = useNavigation<DrawerNavigation>();
  const {styles} = usePreAuthStyles();
  const {Colors, Layout} = useTheme();
  const dispatch = useDispatch();
  const { showToast } = useToast();
  const { saveProfileInfo } = useSaveProfileInfo()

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

      // ✅ Show full Apple sign-in response in toast
      showToast(
        "success",
        `Apple Sign-In Response:\n${JSON.stringify(appleAuthRequestResponse, null, 2)}`
      );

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
    <Animated.View testID={testID} style={styles.content} exiting={SlideOutLeft.duration(500)}>
      <Image source={Colors.logo} style={styles.logo} />
      <Text style={styles.subheading}>{'Register\nyour account'}</Text>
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
            email: {value, error: ''},
          }))
        }
        containerStyle={{marginTop: 20, marginBottom: 15}}
      />
      <InputBox
        testID='password-field'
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
          testID='register-button'
          icon={
            loading ? (
              <ActivityIndicator testID='register-activity-indicator' size={25} color={Colors.white} />
            ) : (
              'arrowright'
            )
          }
          onPress={handleRegister}
          disabled={loading}
        />
      </View>

      <View style={styles.lineContent}>
        <View style={styles.line}></View>
        <Text style={styles.lineText}>OR</Text>
        <View style={styles.line}></View>
      </View>

      <View style={[styles.lineContent, {marginVertical: 5}]}>
          <Button
            label="Sign in with Google"
            onPress={signInWithGoogle}
            style={[isPlatformIos() ? styles.smallButtonIos : styles.smallButton, {marginRight: moderateScale(5)}]}
          />
          <Button 
            onPress={onAppleButtonPress}
            label="Sign in with Apple ID" 
            style={[isPlatformIos() ? styles.smallButtonIos : styles.smallButton]} 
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

export default RegisterStep1;
