import {View, Text} from 'react-native';
import React from 'react';
import {useNavigation} from '@react-navigation/native';
import {DrawerNavigation} from '../navigation';
import {useTheme} from '../hooks';
import {usePreAuthStyles} from '../modules/Auth/components/page';
import {Button, ContentLogin} from '../components/common';
import crashlytics, {
  getCrashlytics,
  log as crashlyticsLog,
} from '@react-native-firebase/crashlytics';

const StartScreen = () => {
  const navigation = useNavigation<DrawerNavigation>();
  const {styles} = usePreAuthStyles();
  const {Layout} = useTheme();

  return (
    <ContentLogin>
      <View style={[styles.content, Layout.alignItemsStart]}>
        <Text testID="heading" style={styles.heading}>
          {'QuantaFI'}
        </Text>
        <Text testID="body-text" style={styles.text}>
          Build your wealth, one budget and debt payment at a time. Your road to
          financial freedom starts here.
        </Text>
        <Button
          testID="start-button"
          icon="arrowright"
          containerStyle={{marginTop: 20, marginBottom: 40}}
          onPress={() => navigation.navigate('Login')}
        />
      </View>
    </ContentLogin>
  );
};

export default StartScreen;
