import {View, Text, TouchableOpacity} from 'react-native';
import React from 'react';
import {useNavigation} from '@react-navigation/native';
import {StackNavigation} from '../navigation';
import {Content} from '../components/common';

const HomeScreen = () => {
  const navigation = useNavigation<StackNavigation>();

  return (
    <Content>
      <TouchableOpacity onPress={() => navigation.navigate('Login')}>
        <Text style={{color: 'white'}}>HomeScreen</Text>
      </TouchableOpacity>
    </Content>
  );
};

export default HomeScreen;
