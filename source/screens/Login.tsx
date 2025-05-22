import {View, Text, Image, ActivityIndicator} from 'react-native';
import React from 'react';
import {RouteProp, useNavigation, useRoute} from '@react-navigation/native';
import {DrawerNavigation} from '../navigation';
import {useDispatch, useSelector} from 'react-redux';
import {RootState} from '../redux/store';
import {loginUser} from '../redux/reducers/login/index.action';
import {
  Button,
  ContentLogin,
  InputBox,
  SimpleButton,
} from '../components/common';
import {useTheme} from '../hooks';
import {EmailIcon, LockIcon} from '../../assets/icons';
import {usePreAuthStyles} from '../components/pages/PreAuth';
import {validateEmail, validatePassword} from '../utils/validations';

import {
  GoogleSignin,
  GoogleSigninButton,
  isErrorWithCode,
  isSuccessResponse,
  statusCodes,
} from '@react-native-google-signin/google-signin';
import { signInWithApple } from '../utils/SignInServices/appleSignInServices';
import appleAuth from '@invertase/react-native-apple-authentication';
import auth, { getAuth, GoogleAuthProvider, signInWithCredential } from "@react-native-firebase/auth"

const LoginScreen = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation<DrawerNavigation>();
  const route: RouteProp<
    {params: {email: string; newUser?: boolean}},
    'params'
  > = useRoute();

  const [state, setState] = React.useState({
    email: {value: '', error: ''},
    password: {value: '', error: ''},
    // email: {value: 'ashish.y@the-algo.com', error: ''},
    // password: {value: 'Test@123', error: ''},
  });

  const {styles} = usePreAuthStyles();
  const {Colors, Layout} = useTheme();
  const loginReducer = useSelector((state: RootState) => state.loginReducer);

  React.useEffect(() => {
    if (route && route.params && route.params.email)
      setState(prevVal => ({
        ...prevVal,
        email: {value: route.params.email, error: ''},
      }));
  }, [route]);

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
          {email: state.email.value, password: state.password.value},
          false,
        ),
      );
    }
  };

  const signIn = async () => {

  // await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
  // // Get the users ID token
  // const signInResult = await GoogleSignin.signIn();

  // Try the new style of google-sign in result, from v13+ of that module
  // let idToken = signInResult.data?.idToken;
  // if (!idToken) {
  //   // if you are using older versions of google-signin, try old style result
  //   idToken = signInResult.data?.idToken;
  // }
  // if (!idToken) {
  //   throw new Error('No ID token found');
  // }

  // // Create a Google credential with the token
  // const googleCredential = GoogleAuthProvider.credential(signInResult?.data?.idToken);
  // console.log("credentials =>",googleCredential);
  
  // Sign-in the user with the credential
  // return signInWithCredential(getAuth(), googleCredential);

  try {
    await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
    const response = await GoogleSignin.signIn();
    console.log(response);
    
    // if (isSuccessResponse(response)) {
    //   // setState({userInfo: response.data});
    //   console.log(response);
    //   console.log('============');
    //   console.log(response.data);
    // } else {
    //   // sign in was cancelled by user
    //   console.log('============Error=========');
    // }
  } catch (error) {
    if (isErrorWithCode(error)) {
      switch (error.code) {
        case statusCodes.IN_PROGRESS:
          console.log('============Error1=========');
          // operation (eg. sign in) already in progress
          break;
        case statusCodes.PLAY_SERVICES_NOT_AVAILABLE:
          console.log('============Error2=========');
          // Android only, play services not available or outdated
          break;
        case statusCodes.SIGN_IN_REQUIRED:
          console.log('============Error3=========');
          break;
        default:
          console.log('============Error=========\n', error);
        // some other error happened
      }
    } else {
      console.log('============Error4=========');
      // an error that's not related to google sign in occurred
    }
  }



    // Get the user's ID token
    // const response = await GoogleSignin.signIn();
    // console.log("User credentials =>",response);
    // let token = response.data?.idToken || ''
    // // Create a Google credential with the token
    // const googleCredential = auth.GoogleAuthProvider.credential(token);

    // // Sign-in the user with the credential
  
    // return auth().signInWithCredential(googleCredential);
  };

  const appleSignIn = async () =>{
    if(appleAuth.isSupported){
      let appleAuthResponse = await signInWithApple()
    } else {
      console.log('============Apple sign-in not supported on this device=========');
    }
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

  return (
    <ContentLogin>
      <View style={styles.content}>
        <Image source={Colors.logo} style={styles.logo} />
        <Text style={styles.subheading}>{'Log into\nyour account'}</Text>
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
              loginReducer.loading ? (
                <ActivityIndicator size={25} color={Colors.white} />
              ) : (
                'arrowright'
              )
            }
            onPress={handleLogin}
            disabled={loginReducer.loading}
          />
          <SimpleButton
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
          style={[styles.lineContent, Layout.flexWrap, {marginVertical: 5}]}>
          <Button
            label="Sign in with Google"
            onPress={signIn}
            style={[styles.smallButton, {marginRight: 10}]}
          />
          <Button label="Sign in with Apple ID" onPress={appleSignIn} style={styles.smallButton} />
        </View>
        <SimpleButton
          label="Don’t have an account? Register Now"
          style={styles.bottomBtn}
          onPress={() => navigation.navigate('Register')}
        />
      </View>
    </ContentLogin>
  );
};

export default LoginScreen;
