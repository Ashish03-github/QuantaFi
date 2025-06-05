import {StyleSheet} from 'react-native';
import React from 'react';
import {useTheme} from '../../hooks';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../theme/theme.type';
import {SCREEN_WIDTH} from '../../theme/layout';
import { scale } from '../../theme/scale';

const useBottomSheetStyles = () => {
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
    container: {
      paddingHorizontal: 10,
    },
    heading: {
      ...Fonts.font600,
      ...Fonts.mediumFontSize,
      ...Fonts.textCenter,
      color: Colors.darkGrey,
    },
    headingPrimary: {
      ...Fonts.font600,
      ...Fonts.mediumFontSize,
      ...Fonts.textCenter,
      color: Colors.primaryColor,
    },
    subHeading: {
      ...Fonts.font600,
      ...Fonts.defaultFontSize,
      ...Fonts.textCenter,
      color: Colors.darkGrey,
    },
    notificationText:{
      ...Fonts.font600,
      ...Fonts.defaultFontSize,
      ...Fonts.textCenter,
      color: Colors.white,
    },
    subHeadingNormal: {
      ...Fonts.font500,
      ...Fonts.smallFontSize,
      ...Fonts.textCenter,
      color: Colors.darkGrey,
    },
    subHeadingDanger: {
      ...Fonts.font500,
      ...Fonts.smallFontSize,
      ...Fonts.textCenter,
      color: Colors.red,
    },
    subHeadingPrimary: {
      ...Fonts.font500,
      ...Fonts.smallFontSize,
      ...Fonts.textCenter,
      color: Colors.primaryColor,
    },
    buttons: {
      ...Layout.row,
      // ...Layout.fullWidth,
      ...Layout.justifyContentBetween,
      ...Layout.alignItemsCenter,
      marginTop: 15,
      width: SCREEN_WIDTH - 60,
    },
    button: {
      minWidth: 'auto',
      paddingVertical: 5,
    },
    cancelButton: {
      minWidth: 'auto',
      paddingVertical: 5,
      backgroundColor: 'transparent',
      borderColor: Colors.darkGrey,
    },
    goToNotificationScreenButton:{
      // paddingHorizontal:scale(10),
      // paddingVertical:scale(8),
      borderRadius:scale(100),
      backgroundColor:Colors.primaryColor
    },
    cancelNotification:{
      width:scale(100),
      borderRadius:scale(100),
      backgroundColor:Colors.lightRed
    },
    snoozeReminder:{
      borderRadius:scale(100),
      backgroundColor:Colors.backgroundColor2
    },
    cancelNotificationText:{
      color: Colors.backgroundColor2
    },
    cancelButtonText: {color: Colors.darkGrey},
    rowTextBox: {
      ...Layout.row,
      ...Layout.alignItemsCenter,
      ...Layout.justifyContentBetween,
    },
    rowBox: {
      ...Layout.row,
      ...Layout.alignItemsCenter,
      ...Layout.justifyContentCenter,
    },
    smallText: {
      ...Fonts.font500,
      ...Fonts.sz11,
      ...Fonts.textCenter,
      color: Colors.lightGrey,
    },
  });

export default useBottomSheetStyles;
