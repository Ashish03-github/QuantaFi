import {View, Text} from 'react-native';
import React from 'react';
import {useNavigation} from '@react-navigation/native';
import {DrawerNavigation} from '../../../navigation';
import {ImageCarousel} from '../../../components/common';

const WelcomeScreen = () => {
  const navigation = useNavigation<DrawerNavigation>();

  const headerImages = [
    require('../../../../assets/images/Welcome1.png'),
    require('../../../../assets/images/Welcome1.png'),
  ];
  const headerTexts = [
    {
      heading: 'Manage your finance',
      subHeading: 'easily',
      text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud.',
      onPress: () => navigation.navigate('SetupBudget'),
    },
    {
      heading: 'Manage your finance',
      subHeading: 'easily',
      text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud.',
      onPress: () => navigation.navigate('SetupBudget'),
    },
  ];
  return (
    <View>
      <ImageCarousel
        autoPlay
        loop
        isFavourite={true}
        onFavPress={() => {}}
        headerTexts={headerTexts}
        headerImages={headerImages}
        onInfoPress={() => {}}
      />
    </View>
  );
};

export default WelcomeScreen;
