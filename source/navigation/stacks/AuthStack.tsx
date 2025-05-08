import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { 
    ForgotPasswordScreen, 
    RegisterScreen, 
    LoginScreen,
    WelcomeScreen,
    StartScreen,
} from '../../screens';

const Stack = createStackNavigator();

const AuthStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Start" component={StartScreen} />
    <Stack.Screen name="Welcome" component={WelcomeScreen} />
    <Stack.Screen name="Login" component={LoginScreen} />
    <Stack.Screen name="Register" component={RegisterScreen} />
    <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
  </Stack.Navigator>
);

export default AuthStack;
