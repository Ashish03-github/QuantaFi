import { View, Text, StyleSheet } from 'react-native';
import React from 'react';
import { useTheme } from '../../../hooks';
import { ThemeColors, ThemeFonts, ThemeLayout } from '../../../theme/theme.type';
import { scale, verticalScale } from '../../../theme/scale';
import layout, { SCREEN_HEIGHT } from '../../../theme/layout';

const useNotificationStyle = () => {

    let { Colors, Fonts, Layout } = useTheme();
    let styles = React.useMemo(()=>(
      styleFn(Colors, Fonts, Layout)
    ),[Colors,Fonts,Layout]);
    return { styles };
};

const styleFn = (
  Colors:ThemeColors,
  Fonts:ThemeFonts,
  Layout:ThemeLayout
) =>StyleSheet.create({
  container:{

  },
  cardDateText:{
    ...Fonts.sz13,
    ...Fonts.font600,
    color:Colors.white,
  },
  cardContainer:{
    //...Layout.row,
    height:scale(75),
    marginTop:scale(10),
    borderRadius:scale(20),
    backgroundColor:Colors.backgroundColor2,
  },
  bigCardContainer:{
    //...Layout.row,
    height:scale(140),
    marginTop:scale(10),
    borderRadius:scale(20),
    backgroundColor:Colors.backgroundColor2,
  },
  notificationContainer:{
    ...Layout.row,
    ...Layout.alignItemsCenter,
  },
  notificationButtonContainer:{
    flex:0.35,
    ...Layout.row,
    paddingHorizontal:16,
    ...Layout.alignItemsCenter,
    ...Layout.justifyContentEnd,
  },
  notificationButton:{
    backgroundColor:Colors.primaryColor,
    paddingVertical:6,
    paddingHorizontal:16,
    marginLeft:10,
  },
  closeNotificationButton:{
    backgroundColor:Colors.lightRed,
    paddingVertical:6,
    paddingHorizontal:16,
  },
  cardIconContainer:{
    flex:0.2,
    ...Layout.justifyContentCenter,
    ...Layout.alignItemsCenter,
  },
  cardIcon:{
    width:scale(51),
    height:scale(51),
    borderRadius:scale(51),
    ...Layout.justifyContentCenter,
    ...Layout.alignItemsCenter,
    backgroundColor:Colors.backgroundColor,
  },
  cardIconText:{
    ...Fonts.sz24,
    ...Fonts.font700,
    color:Colors.white,
  },
  notificationTextContainer:{
    flex:0.8,
    paddingRight:scale(5),
    ...Layout.justifyContentCenter,
  },
  notificationText:{
    ...Fonts.sz13,
    ...Fonts.font600,
    color:Colors.white,
  },
  noNotificationContainer:{
    height: SCREEN_HEIGHT - verticalScale(194),
    ...Layout.fullWidth,
    ...Layout.alignItemsCenter,
    ...Layout.justifyContentCenter,
  },
  noNotificationText:{
    ...Fonts.sz12,
    ...Fonts.font500,
    color:Colors.white,
  },
});

export default useNotificationStyle;
