import {View, Text, TouchableOpacity} from 'react-native';
import React from 'react';
import {useNavigation} from '@react-navigation/native';
import {StackNavigation} from '../navigation';

const HomeScreen = () => {
  const navigation = useNavigation<StackNavigation>();

  return (
    <TouchableOpacity
      onPress={() => navigation.navigate('Login')}
      style={{backgroundColor: 'red'}}>
      <Text>HomeScreen</Text>
    </TouchableOpacity>
  );
};

export default HomeScreen;
