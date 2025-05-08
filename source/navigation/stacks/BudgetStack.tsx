import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { BudgetTrackingScreen,SetupBudgetScreen } from '../../screens';

const Stack = createStackNavigator();

const BudgetStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="BudgetMain" component={BudgetTrackingScreen} />
    <Stack.Screen name="SetupBudget" component={SetupBudgetScreen} />
  </Stack.Navigator>
);

export default BudgetStack;
