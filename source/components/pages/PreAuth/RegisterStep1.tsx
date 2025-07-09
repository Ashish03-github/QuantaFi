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
import {useSaveProfileInfo, useTheme, useToast} from '../../../hooks';
import {Button, InputBox, SimpleButton} from '../../common';
import {EmailIcon, LockIcon} from '../../../../assets/icons';
import {IForgotPasswordState} from './index.type';
import { GoogleSignin, isErrorWithCode, isSuccessResponse, statusCodes } from '@react-native-google-signin/google-signin';
import { useSignInWithGoogle } from '../../../hooks';
import auth, { FirebaseAuthTypes } from '@react-native-firebase/auth';
import { useDispatch } from 'react-redux';
import { loginWithApple, loginWithGoogle } from '../../../redux/reducers/login/index.action';
import { isPlatformIos } from '../../../utils/helper';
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
    // console.log("========== SIGN IN WITH GOOGLE ==========");
    try {
      await GoogleSignin.hasPlayServices();
      const response = await GoogleSignin.signIn();
      if (isSuccessResponse(response)) {
          // setState({userInfo: response.data.idToken});
        const googleCredential = auth.GoogleAuthProvider.credential(response.data.idToken);
        // Sign in with the credential
        const userCredential = await auth().signInWithCredential(googleCredential);
         const { displayName, email } = userCredential.user;
        // console.log('Firebase user info:', userCredential.user);
        // Store Firebase user or token if needed
        //let { userData } =  await storeSignInWithGoogleResponse({ idToken: await userCredential.user.getIdToken() });
        if(userCredential?.user?.uid){
          await AsyncStorage.setItem('loginProvider','google')
          dispatch(loginWithGoogle({ idToken : await userCredential.user.getIdToken(), firstName:displayName?.split('')[0] ?? 'Guest', lastName:displayName?.split('')[1] ?? ''  }, true));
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
          //  console.log('============Error2=========');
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
      // Start the sign-in request
      const appleAuthRequestResponse = await appleAuth.performRequest({
        requestedOperation: appleAuth.Operation.LOGIN,
        // As per the FAQ of react-native-apple-authentication, the name should come first in the following array.
        // See: https://github.com/invertase/react-native-apple-authentication#faqs
        requestedScopes: [appleAuth.Scope.FULL_NAME, appleAuth.Scope.EMAIL],
      });
      const { nonce, fullName } = appleAuthRequestResponse;

      // Ensure Apple returned a user identityToken
      if (!appleAuthRequestResponse.identityToken) {
        throw new Error('Apple Sign-In failed - no identify token returned');
      }

      // Create a Firebase credential from the response
      const { identityToken } = appleAuthRequestResponse
      // console.log('IOS IDENTITY TOKEN =>', identityToken);
      if (identityToken) {
        const { identityToken, nonce, fullName } = appleAuthRequestResponse;
        let name = '';
        if (fullName) {
          const { givenName, familyName } = fullName;
          name = givenName ?? familyName ?? "Guest User"
        }
        // Create Firebase credential from Apple token
        const appleCredential = auth.AppleAuthProvider.credential(identityToken, nonce);
        // Sign in with Firebase using the credential
        const firebaseUserCredential = await auth().signInWithCredential(appleCredential);
        // Get Firebase ID token to send to your backend
        const firebaseIdToken = await firebaseUserCredential.user.getIdToken();
        // console.log('FIREBASE TOKEN FROM IOS IDENTITY TOKEN =>', firebaseIdToken);
        // Now send this token to your backend
        // const payload = { firstName: name, lastName: '',phoneNumber: '' };
        // await saveProfileInfo(payload);
        await AsyncStorage.setItem('loginProvider','apple')
        dispatch(loginWithApple({ idToken: firebaseIdToken, firstName:name, lastName:"" }, false));
        // Send token to your backend to create a session
        //dispatch(loginWithApple({ idToken: identityToken }, false));
      } else {
        // console.warn('No identity token returned');
      }
    } catch (error) {
      console.error('Apple Sign-In error', error);
      showToast('error', `Sign-In with Apple ID will only work on IOS device.`);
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
