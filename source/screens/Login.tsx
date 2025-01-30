import {View, Text, StyleSheet} from 'react-native';
import React from 'react';
import {Button, ContentLogin} from '../components';
import {useTheme} from '../hooks';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../theme/theme.type';

const LoginScreen = () => {
  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  return (
    <ContentLogin>
      <View style={styles.content}>
        <Text style={styles.subheading}>{'Manage\nyour finance'}</Text>
        <Text style={styles.heading}>effortlessly</Text>
        <Text style={styles.text}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
          minim veniam, quis nostrud.
        </Text>
        <Button icon="arrowright" containerStyle={{marginTop: 20}} />
      </View>
    </ContentLogin>
  );
};

const stylesFn = (
  Colors: ThemeColors,
  Fonts: ThemeFonts,
  Layout: ThemeLayout,
) =>
  StyleSheet.create({
    content: {
      ...Layout.alignItemsStart,
    },
    heading: {
      ...Fonts.font400,
      ...Fonts.sz40,
      color: Colors.primaryColor,
    },
    subheading: {
      ...Fonts.font600,
      ...Fonts.bigFontSize,
      color: Colors.white,
    },
    text: {...Fonts.font500, ...Fonts.sz13, color: Colors.lightGrey},
  });

export default LoginScreen;
