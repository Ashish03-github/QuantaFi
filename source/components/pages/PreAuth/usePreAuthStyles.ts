import {View, Text, StyleSheet, Platform} from 'react-native';
import React from 'react';
import {useTheme} from '../../../hooks';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../../theme/theme.type';
import { isPlatformIos } from '../../../utils/helper';
import { SCREEN_WIDTH } from '../../../theme/layout';
import { scale } from '../../../theme/scale';

const usePreAuthStyles = () => {
  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  return {styles};
};

const stylesFn = (
  Colors: ThemeColors,
  Fonts: ThemeFonts,
  Layout: ThemeLayout,
) =>
  StyleSheet.create({
    content: {
      paddingHorizontal: isPlatformIos() ? 16 : 0
      // ...Layout.alignItemsStart,
    },
    logo: {
      height: 40,
      width: 40 * 0.833,
      marginBottom: 10,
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
    smallText: {...Fonts.font500, ...Fonts.sz11, color: Colors.lightGrey},
    lineContent: {
      ...Layout.row,
      ...Layout.alignItemsCenter,
      ...Layout.justifyContentCenter,
      width: Layout.screenWidth.width - 60,
      marginVertical: 10,
    },
    line: {
      ...Layout.screenWidth,
      height: 2,
      backgroundColor: Colors.grey,
    },
    lineText: {
      ...Fonts.font500,
      ...Fonts.defaultFontSize,
      color: Colors.grey,
      marginHorizontal: 10,
    },
    smallButton: {
      paddingVertical: 5,
      paddingHorizontal: 11,
      // width:scale(SCREEN_WIDTH*0.35),
      // height:scale(30),
      // borderRadius:scale(20)
    },
    smallButtonIos:{
      width:scale(SCREEN_WIDTH*0.35),
      height:scale(30),
      borderRadius:scale(20)
    },
    bottomBtn: {
      ...Layout.alignItemSelfCenter,
      marginTop: 10,
    },
    
  });

export default usePreAuthStyles;
