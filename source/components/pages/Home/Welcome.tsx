import {View, Text, TouchableOpacity} from 'react-native';
import React from 'react';
import useDashboardStyle from './useDashboardStyle';
import {useNavigation} from '@react-navigation/native';
import {DrawerNavigation} from '../../../navigation';
import {useSelector} from 'react-redux';
import {RootState} from '../../../redux/store';
import { AppText } from '../../common';

const Welcome = () => {
  const {styles} = useDashboardStyle();
  const navigation = useNavigation<DrawerNavigation>();
  const loggedInUser = useSelector((state: RootState) => state.loggedInUser);
  //console.log("User =>",loggedInUser);
  

  return (
    <View style={styles.welcomeSection}>
      <View style={styles.nameContainer}>
        <AppText style={styles.welcomeText}>Welcome</AppText>
        <AppText numberOfLines={1} style={styles.nameText}>
          {loggedInUser.user?.userProfile?.firstName}{' '}
          {loggedInUser.user?.userProfile?.lastName}
        </AppText>
      </View>
      <View style={styles.trendIndicatiorContainer}>
        <TouchableOpacity
          onPress={() => navigation.navigate('Reporting')}
          style={styles.trendIndicatior}>
          <Text numberOfLines={1} allowFontScaling={false} style={styles.trendIndicatorText}>All trends and reports</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Welcome;
