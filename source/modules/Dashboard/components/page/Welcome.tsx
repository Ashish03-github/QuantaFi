import React from 'react';
import {View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {DrawerNavigation} from '../../../../navigation';
import useDashboardStyle from '../../styles/useDashboardStyle';
import WelcomeHeader from './WelcomeHeader';
import WelcomeTrendButton from './WelcomeTrendButton';

const Welcome = () => {
  const {styles} = useDashboardStyle();
  const navigation = useNavigation<DrawerNavigation>();

  return (
    <View testID="welcome-section" style={styles.welcomeSection}>
      <WelcomeHeader />
      <WelcomeTrendButton
        onNavigateToReporting={() => navigation.navigate('Reporting')}
      />
    </View>
  );
};

export default Welcome;
