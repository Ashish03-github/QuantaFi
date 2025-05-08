import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { ExpensesScreen } from '../../screens';

const Stack = createStackNavigator();

const ExpensesStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="ExpensesMain" component={ExpensesScreen} />
  </Stack.Navigator>
);

export default ExpensesStack;
