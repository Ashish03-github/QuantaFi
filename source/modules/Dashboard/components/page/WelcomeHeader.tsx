import React from 'react';
import {View, Text} from 'react-native';
import {useSelector} from 'react-redux';
import {RootState} from '../../../../redux/store';
import {validateOnlyChacters} from '../../../../utils/validations';
import useDashboardStyle from '../../styles/useDashboardStyle';

const WelcomeHeader: React.FC = () => {
  const {styles} = useDashboardStyle();
  const loggedInUser = useSelector((state: RootState) => state.loggedInUser);
  const firstName = loggedInUser.user?.userProfile?.firstName || '';
  const lastName = loggedInUser.user?.userProfile?.lastName || '';
  const rawName = `${firstName} ${lastName}`.trim();
  const cleanName = validateOnlyChacters(rawName) || '';

  return (
    <View style={styles.nameContainer}>
      <Text style={styles.welcomeText}>Welcome</Text>
      <Text testID="user-name" numberOfLines={1} style={styles.nameText}>
        {cleanName}
      </Text>
    </View>
  );
};

export default WelcomeHeader;
