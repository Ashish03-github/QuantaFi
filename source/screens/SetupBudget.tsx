import {View, Text, Image, StyleSheet} from 'react-native';
import React from 'react';
import LinearGradient from 'react-native-linear-gradient';
import {useTheme} from '../hooks';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../theme/theme.type';
import {SCREEN_WIDTH} from '../theme/layout';

const SetupBudgetScreen = () => {
  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );
  return (
    <View style={styles.container}>
      <Image
        source={require('../../assets/images/Welcome1.png')}
        style={[styles.image]}
      />
      <LinearGradient
        colors={Colors.postAuthGradient}
        style={[styles.image, StyleSheet.absoluteFill]}></LinearGradient>
    </View>
  );
};

const stylesFn = (
  Colors: ThemeColors,
  Fonts: ThemeFonts,
  Layout: ThemeLayout,
) =>
  StyleSheet.create({
    container: {
      ...Layout.fill,
      backgroundColor: Colors.backgroundColor,
    },
    image: {
      width: SCREEN_WIDTH,
      height: 300,
    },
  });

export default SetupBudgetScreen;
