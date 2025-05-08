import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { NotificationScreen } from '../../screens';

const Stack = createStackNavigator();

const NotificationStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="NotificationMain" component={NotificationScreen} />
  </Stack.Navigator>
);

export default NotificationStack;
