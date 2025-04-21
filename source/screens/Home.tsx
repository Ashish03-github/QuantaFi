import {View, Text, TouchableOpacity} from 'react-native';
import React from 'react';
import {useNavigation} from '@react-navigation/native';
import {DrawerNavigation} from '../navigation';
import {Button, Content} from '../components/common';

const HomeScreen = () => {
  const navigation = useNavigation<DrawerNavigation>();

  return (
    <Content>
      <TouchableOpacity onPress={() => navigation.navigate('Login')}>
        <Text style={{color: 'white'}}>HomeScreen</Text>
        <Button label='Reporting' onPress={()=>navigation.navigate('Reporting')} />
      </TouchableOpacity>
    </Content>
  );
};

export default HomeScreen;
