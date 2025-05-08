import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import Reporting from '../../screens/Reporting';

const Stack = createStackNavigator();

const ReportingStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="ReportingMain" component={Reporting} />
  </Stack.Navigator>
);

export default ReportingStack;
