import { StyleSheet } from 'react-native';
import React from 'react';
import { useTheme } from '../../../hooks';
import { ThemeColors, ThemeFonts, ThemeLayout } from '../../../theme/theme.type';
import { scale, verticalScale } from '../../../theme/scale';

const useCategoryTransactionsSheetStyles = () => {
  const { Colors, Fonts, Layout } = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts],
  );

  return { styles };
};

const stylesFn = (Colors: ThemeColors, Fonts: ThemeFonts, Layout: ThemeLayout) =>
  StyleSheet.create({
    sheetContent: {
      flex: 1,
      paddingBottom: verticalScale(20),
    },
    categoryTitle: {
      ...Fonts.font600,
      ...Fonts.sz20,
      color: Colors.white,
      // marginBottom: verticalScale(8),
    },
    summaryContainer: {
      ...Layout.column,
      ...Layout.alignItemsStart,
      marginBottom: verticalScale(20),
      paddingHorizontal: scale(4),
    },
    summaryHeadingRow: {
      ...Layout.row,
      ...Layout.alignItemsEnd
    },
    selectedCategory: {
      ...Fonts.font500,
      color: Colors.white,
      ...Fonts.sz20,
      marginRight: scale(8),
    },
    summaryHeadingLabel: {
      ...Fonts.font500,
      color: Colors.white,
      ...Fonts.sz30,
      marginRight: scale(8),
    },
    summaryHeadingValue: {
      ...Fonts.font500,
      ...Fonts.sz36,
      color: Colors.white,
    },
    summaryMetaText: {
      ...Fonts.font500,
      color: Colors.lightGrey,
      ...Fonts.sz16,
      // marginTop: verticalScale(6),
    },
    transactionRow: {
      ...Layout.row,
      ...Layout.justifyContentBetween,
      ...Layout.alignItemsEnd,
      paddingVertical: verticalScale(12),
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderColor: Colors.backgroundColor2,
    },
    transactionMeta: {
      flex: 1,
      paddingRight: scale(12),
    },
    merchantText: {
      ...Fonts.font500,
      color: Colors.white,
      fontSize: scale(13),
    },
    dateText: {
      ...Fonts.sz10,
      ...Fonts.font400,
      color: Colors.lightGrey,
      marginTop: verticalScale(2),
    },
    tagChip: {
      marginTop: verticalScale(6),
      alignSelf: 'flex-start',
      backgroundColor: Colors.backgroundColor2,
      borderRadius: scale(20),
      paddingHorizontal: scale(20),
      paddingVertical: verticalScale(4),
    },
    tagText: {
      ...Fonts.font500,
      color: Colors.white,
      ...Fonts.sz10,
      letterSpacing: 0.2,
    },
    transactionRight: {
      alignItems: 'center',
    },
    amountText: {
      ...Fonts.font600,
      color: Colors.white,
      fontSize: scale(13),
      marginBottom: verticalScale(4),
    },
    editButton: {
      paddingHorizontal: scale(10),
      paddingVertical: verticalScale(4),
      backgroundColor: Colors.backgroundColor,
      borderRadius: scale(20),
    },
    emptyContainer: {
      flexGrow: 1,
      ...Layout.center,
    },
    emptyText: {
      ...Fonts.font500,
      color: Colors.lightGrey,
      ...Fonts.textCenter,
    },
    editModeContainer: {
      width: '100%',
      paddingBottom: verticalScale(20),
    },
    editModeCategoryName: {
      ...Fonts.font600,
      ...Fonts.sz18,
      color: Colors.white,
      ...Fonts.textLeft,
      marginBottom: verticalScale(10),
    },
    differenceText: {
      ...Fonts.font500,
      ...Fonts.sz14,
      // marginTop: verticalScale(),
      marginBottom: verticalScale(10),
      ...Fonts.textLeft,
    },
    increaseText: {
      color: Colors.primaryColor,
    },
    decreaseText: {
      color: Colors.lightRed,
    },
    buttonRow: {
      width: '100%',
      ...Layout.row,
      ...Layout.alignItemsCenter,
      ...Layout.justifyContentBetween,
      height: verticalScale(60),
      paddingVertical: scale(10),
    },
    cancelButton: {
      width: scale(120),
      borderRadius: scale(100),
      paddingVertical: scale(10),
      paddingHorizontal: scale(10),
      backgroundColor: Colors.backgroundColor2,
    },
    cancelButtonText: {
      ...Fonts.sz14,
      ...Fonts.font600,
      color: Colors.white,
    },
    saveButton: {
      width: scale(120),
      borderRadius: scale(100),
      paddingVertical: scale(10),
      paddingHorizontal: scale(10),
      backgroundColor: Colors.primaryColor,
    },
    saveButtonText: {
      ...Fonts.sz14,
      ...Fonts.font600,
      color: Colors.backgroundColor2,
    }
  });

export default useCategoryTransactionsSheetStyles;

