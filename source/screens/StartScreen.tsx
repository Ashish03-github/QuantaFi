import {View, Text} from 'react-native';
import React from 'react';
import {useNavigation} from '@react-navigation/native';
import {DrawerNavigation} from '../navigation';
import {useTheme} from '../hooks';
import {usePreAuthStyles} from '../components/pages/PreAuth';
import {Button, ContentLogin} from '../components/common';

const StartScreen = () => {
  const navigation = useNavigation<DrawerNavigation>();
  const {styles} = usePreAuthStyles();
  const {Layout} = useTheme();

  return (
    <ContentLogin>
      <View style={[styles.content, Layout.alignItemsStart]}>
        <Text testID='heading' style={styles.subheading}>{'Manage\nyour finance'}</Text>
        <Text style={styles.heading}>effortlessly</Text>
        <Text style={styles.text}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
          minim veniam, quis nostrud.
        </Text>
        <Button
          testID='start-button'
          icon="arrowright"
          //withGradient={false}
          containerStyle={{marginTop: 20, marginBottom: 40}}
          //style={{width:scale(71),height:scale(51),borderRadius:scale(20)}}
          onPress={() => navigation.navigate('Login')}
        />
      </View>
    </ContentLogin>
  );
};

export default StartScreen;
