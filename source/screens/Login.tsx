import {View, Text, Image} from 'react-native';
import React from 'react';
import {useNavigation} from '@react-navigation/native';
import {DrawerNavigation} from '../navigation';
import {useDispatch} from 'react-redux';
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

const LoginScreen = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation<DrawerNavigation>();
  const [state, setState] = React.useState({
    email: {value: 'anjani@the-algo.com', error: ''},
    password: {value: 'Test@123', error: ''},
  });

  const {styles} = usePreAuthStyles();
  const {Colors, Layout} = useTheme();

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
        loginUser({email: state.email.value, password: state.password.value}),
      );
    }
  };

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
          <Button icon="arrowright" onPress={handleLogin} />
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
            style={[styles.smallButton, {marginRight: 10}]}
          />
          <Button label="Sign in with Apple ID" style={styles.smallButton} />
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
