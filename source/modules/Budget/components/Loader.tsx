import React from 'react';
import {Text, ActivityIndicator} from 'react-native';
import {useTheme} from '../../../hooks';
import useBudgetStyles from './useBudgetStyles';
import Animated, {
  FadeIn,
  FadeOut,
  SlideInRight,
  SlideOutLeft,
} from 'react-native-reanimated';

interface LoaderProps {
  testID?:string
}

const Loader: React.FC<LoaderProps> = (props) => {
  const {Colors, Layout} = useTheme();
  const {styles} = useBudgetStyles();

  return (
    <Animated.View
      testID={props.testID}
      style={[Layout.fill, Layout.alignItemsCenter]}
      entering={FadeIn.duration(500)}
      exiting={FadeOut.duration(500)}>
      <ActivityIndicator color={Colors.primaryColor} size="large" />
      <Text style={styles.budgetItemText}>Loading..</Text>
    </Animated.View>
  );
};

export default Loader;
