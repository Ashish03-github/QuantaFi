import React from 'react';
import {useTheme} from '../../../hooks';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../../theme/theme.type';
import {StyleSheet} from 'react-native';
import {scale, verticalScale} from '../../../theme/scale';
import { isPlatformIos } from '../../../utils/helper';

const useBillStyles = () => {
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
    addBillButton: {
      backgroundColor: Colors.primaryColor,
      ...Layout.colCenter,
      borderRadius: scale(20),
      paddingHorizontal: scale(16),
      paddingVertical: scale(6),
      ...Layout.selfEnd,
    },
    addBillText: {
      ...Fonts.font500,
      ...Fonts.defaultFontSize,
      color: Colors.black,
    },
    tabContainer: {
      ...Layout.fullWidth,
      ...Layout.row,
      height: scale(53),
      backgroundColor: Colors.black,
      marginTop: scale(16),
      borderRadius: scale(26),
      ...Layout.justifyContentAround,
      ...Layout.alignItemsCenter,
    },
    tabItemStyle: {
      paddingVertical: 8,
      paddingHorizontal: scale(64),
      backgroundColor: Colors.primaryColor,
      ...Layout.colCenter,
    },
    button: {
      // marginHorizontal:0,
      paddingVertical: scale(6),
      borderWidth: 1,
      borderRadius:scale(100),
    },
    sortAndFilterContainer: {
      ...Layout.row,
      ...Layout.justifyContentBetween,
      //    ...Layout.rowCenter
    },
    sortContainer: {
      ...Layout.row,
      ...Layout.alignItemsCenter,
      ...Layout.justifyContentBetween,
    },
    sortText: {
      ...Fonts.smallFontSize,
      ...Fonts.font500,
      color: Colors.white,
      marginRight: 5,
    },
    dueDateDropdownsContainer: {
      height: scale(35),
      ...Layout.row,
      ...Layout.justifyContentEnd,
      ...Layout.alignItemsCenter,
    },
    filterItemText: {
      ...Fonts.font500,
      color: Colors.white,
      ...Fonts.sz10,
    },
    noItemFountContainer: {
      ...Layout.fullWidth,
      ...Layout.fullHeight,
      ...Layout.colCenter,
    },
    messageText: {
      ...Fonts.font500,
      ...Fonts.sz12,
      color: Colors.white,
    },
    alltypeOfSortingContainer: {
      marginTop: scale(14),
    },
    dueAndPaidContainer: {
      width: '100%',
      marginTop: scale(5),
    },
    paidAndCategoryContainer: {
      flexDirection: 'row',
      marginTop: scale(5),
    },
    secondDropdownContainerText: {
      ...Fonts.font500,
      color: Colors.white,
      ...Fonts.sz10,
      position: 'absolute',
      right: scale(110),
      top: scale(5),
    },
    selectDateDropdownStyle: {
      // flexDirection:"row",
      width: scale(105),
      height: scale(24),
      paddingHorizontal: scale(8),
      paddingVertical: 5,
      alignSelf: 'flex-end',
    },
    dropdownTextStyle: {
      ...Fonts.sz10,
      ...Fonts.font500,
    },
    paidContainer: {
      flex: 0.53,
      height: 40,
      flexDirection: 'row-reverse',
    },
    paidDropDownStyle: {
      width: scale(105),
      height: scale(24),
      paddingHorizontal: scale(8),
      paddingVertical: 5,
      position: 'absolute',
      marginTop: 0,
      right: 0,
    },
    dropdownStyle:{
      width: scale(140),
      left:'60%',
    },
    categoryContainer: {
      flex: 0.47,
      height: 40,
      // backgroundColor:"pink",
      flexDirection: 'row-reverse',
      // justifyContent:"center",
    },
    billItemContainer: {
      width: '100%',
      marginTop: scale(10),
      // ❌ REMOVE this fixed height:
      // height: isPlatformIos()? scale(120) : scale(130),
      backgroundColor: Colors.backgroundColor2,
      borderRadius: scale(20),
      paddingHorizontal: scale(16),
      paddingVertical: scale(10),
    },

    billHeadingContainer: {
      // flex:0.2,
      flexDirection: 'row',
      alignItems: 'center',
    },
    billHeadingText: {
      color: Colors.white,
      ...Fonts.defaultFontSize,
      ...Fonts.font500,
    },
    billTypeTextContainer: {
      backgroundColor: Colors.black50,
      paddingHorizontal: scale(12),
      justifyContent: 'center',
      paddingVertical: scale(3),
      // height:scale(16),
      borderRadius: scale(20),
      marginHorizontal: scale(3),
    },
    billTypeText: {
      ...Fonts.sz10,
      ...Fonts.font500,
      color: Colors.white,
      backgroundColor: Colors.black50,
      paddingHorizontal: scale(12),
      paddingVertical: scale(2),
      borderRadius: scale(20),
      marginHorizontal: scale(3),
    },
    billDetailsTextContainer: {
      ...Layout.row,
      ...Layout.justifyContentCenter,
    },
    billDetailsText: {
      ...Fonts.sz11,
      ...Fonts.font500Italic,
      color: Colors.mediumGrey,
    },
    billPriceContainer: {
      flexDirection: 'row',
      marginTop:scale(5),
      // backgroundColor:"red"
    },
    priceAndDueDateContainer: {
      flex: 0.5,
      justifyContent: 'center',
    },
    priceText: {
      ...Fonts.sz20,
      ...Fonts.font600,
      marginBottom: scale(-5),
      color: 'white',
    },
    dateText: {
      ...Fonts.sz10,
      ...Fonts.font500,
      color: Colors.white,
      marginTop:verticalScale(2),
    },
    editAndMarkAsPaidContainer: {
      flex: 0.5,
      ...Layout.row,
      ...Layout.center,
      ...Layout.justifyContentEnd,
    },
    editIconButton: {
      ...Layout.center,
      paddingVertical:scale(4),
      borderRadius: scale(20),
      marginHorizontal:scale(5),
      paddingHorizontal: scale(12),
      backgroundColor: Colors.primaryColor,
    },
    markAsPaidText: {
      ...Fonts.sz10,
      ...Fonts.font500,
    },
    sortingDropdwonContainer:{
      position: 'absolute',
      marginTop: scale(20),
      zIndex: 10,
      backgroundColor: Colors.backgroundColor2,
      borderRadius: scale(20),
      width:scale(120),
      height:scale(80),
    },
    sortOptionButton: {
      flex:1,
    },
    sortOptionText: {
      ...Fonts.smallFontSize,
      ...Fonts.font500,
    },
  });

export default useBillStyles;
