import {View, Text, TouchableOpacity} from 'react-native';
import React from 'react';
import useDashboardStyle from './useDashboardStyle';
import {useNavigation} from '@react-navigation/native';
import {DrawerNavigation} from '../../../navigation';
import {useSelector} from 'react-redux';
import {RootState} from '../../../redux/store';
import { validateOnlyChacters } from '../../../utils/validations';

const Welcome = () => {
  const {styles} = useDashboardStyle();
  const navigation = useNavigation<DrawerNavigation>();
  const loggedInUser = useSelector((state: RootState) => state.loggedInUser);
  const firstName = loggedInUser.user?.userProfile?.firstName || '';
  const lastName = loggedInUser.user?.userProfile?.lastName || '';
  const rawName = `${firstName} ${lastName}`.trim();
  const cleanName = validateOnlyChacters(rawName) || '';
  

  return (
    <View testID='welcome-section' style={styles.welcomeSection}>
      <View style={styles.nameContainer}>
        <Text style={styles.welcomeText}>Welcome</Text>
        <Text testID='user-name' numberOfLines={1} style={styles.nameText}>{cleanName}</Text>
      </View>
      <View style={styles.trendIndicatiorContainer}>
        <TouchableOpacity
          testID='trends-reporting-btn'
          onPress={() => navigation.navigate('Reporting')}
          style={styles.trendIndicatior}>
          <Text numberOfLines={1} allowFontScaling={false} style={styles.trendIndicatorText}>All trends and reports</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Welcome;
