import {View, Text} from 'react-native';
import React from 'react';
import {useNavigation} from '@react-navigation/native';
import {DrawerNavigation} from '../navigation';
import {useTheme} from '../hooks';
import {usePreAuthStyles} from '../module/Auth/components/page';
import {Button, ContentLogin} from '../components/common';
import crashlytics, {
  getCrashlytics,
  log as crashlyticsLog,
} from '@react-native-firebase/crashlytics';

const StartScreen = () => {
  const navigation = useNavigation<DrawerNavigation>();
  const {styles} = usePreAuthStyles();
  const {Layout} = useTheme();

  React.useEffect(() => {
    // Log on mount so it is attached to any future crash reports
    // crashlytics().log('StartScreen mounted');
    // Optionally, record a test non-fatal error to verify Crashlytics in dev
    // crashlytics().recordError(new Error('Test non-fatal from StartScreen'));
    // For a deliberate crash test, temporarily uncomment below:
    // crashlytics().crash();
  }, []);

  return (
    <ContentLogin>
      <View style={[styles.content, Layout.alignItemsStart]}>
        {/* <Text testID='heading' style={styles.subheading}>{'Manage\nyour finance'}</Text> */}
        <Text testID="heading" style={styles.heading}>
          {'QuantaFI'}
        </Text>
        {/* <Text style={styles.heading}>effortlessly</Text> */}
        <Text testID="body-text" style={styles.text}>
          Build your wealth, one budget and debt payment at a time. Your road to
          financial freedom starts here.
        </Text>
        <Button
          testID="start-button"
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
