import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import MyProfile from '../../screens/MyProfile';
// import EditProfile // Replace with your profile edit screen

const Stack = createStackNavigator();

const ProfileStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="ProfileMain" component={MyProfile} />
    {/* // <Stack.Screen name="EditProfile" component={EditProfile} /> */}
  </Stack.Navigator>
);

export default ProfileStack;
