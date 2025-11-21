// import { View, Text, StyleSheet } from 'react-native';
// import React from 'react';
// import { ThemeColors, ThemeFonts, ThemeLayout } from '../../../theme/theme.type';
// import { useTheme } from '../../../hooks';
// import { fontScale, moderateScale, scale, verticalScale } from '../../../theme/scale';
// import { isPlatformIos } from '../../../utils/helper';

// const useBudgetStyles = () => {
//   const { Colors, Fonts, Layout } = useTheme();
//   const styles = React.useMemo(
//     () => stylesFn(Colors, Fonts, Layout),
//     [Colors, Fonts, Layout],
//   );

//   return { styles };
// };

// const stylesFn = (
//   Colors: ThemeColors,
//   Fonts: ThemeFonts,
//   Layout: ThemeLayout,
// ) =>
//   StyleSheet.create({
//     nodata: {
//       ...Fonts.font500,
//       ...Fonts.smallFontSize,
//       ...Fonts.textCenter,
//       color: Colors.lightGrey,
//     },
//     budgetHeaderText: {
//       ...Fonts.font500,
//       ...Fonts.defaultFontSize,
//       color: Colors.primaryColor,
//       marginTop: 15,
//       marginLeft: 10,
//     },
//     budgetItemBox: {
//       backgroundColor: Colors.black50,
//       paddingVertical: 15,
//       paddingHorizontal: 15,
//       borderRadius: 20,
//       marginBottom: 20,
//     },
//     button: {
//       paddingVertical: 3,
//       paddingHorizontal: 15,
//       borderWidth: 1,
//     },
//     budgetItems: {
//       marginTop: 10,
//       marginBottom: 15,
//     },
//     budgetItem: {
//       ...Layout.row,
//       ...Layout.alignItemsCenter,
//       ...Layout.justifyContentBetween,
//       marginBottom: 10,
//     },
//     budgetItemText: {
//       ...Fonts.font500,
//       ...Fonts.defaultFontSize,
//       color: Colors.white,
//     },
//     budgetItemLine: {
//       ...Layout.fill,
//       borderBottomWidth: 1,
//       borderBottomColor: Colors.grey,
//       borderStyle: isPlatformIos() ? 'solid' : 'dashed',
//       borderRadius: 20,
//       marginHorizontal: 10,
//     },

//     chartContainer: { paddingBottom: scale(20) },
//     heading: {
//       ...Fonts.font500,
//       ...Fonts.mediumFontSize,
//       color: Colors.white,
//     },
//     subHeading: {
//       ...Fonts.font500,
//       ...Fonts.smallFontSize,
//       color: Colors.white,
//       marginRight: scale(10)
//     },
//     dropdown: {
//       ...Layout.row,
//       ...Layout.alignItemsCenter,
//       ...Layout.justifyContentEnd,
//       marginTop: 10,
//       // backgroundColor: 'red'
//     },
//     legend: {
//       ...Layout.row,
//       ...Layout.alignItemsCenter,
//       marginHorizontal: scale(20)
//       // backgroundColor: "red"
//       // marginTop: verticalScale(5),
//     },
//     legendBox: {
//       height: scale(10),
//       width: scale(10),
//       borderRadius: scale(2),
//       marginHorizontal: scale(5)
//     },
//     legendText: {
//       ...Fonts.font500,
//       fontSize: fontScale(10),
//       marginTop: scale(3),
//       color: Colors.white,
//       // marginLeft: 5,
//     },

//     tavleContainer: {
//       marginTop: 15,
//       paddingBottom: scale(10),
//     },
//     rowBox: {
//       borderBottomWidth: 1,
//       borderBottomColor: Colors.backgroundColor2,
//       marginBottom: 8,
//       paddingBottom: 8,
//     },
//     headerText: {
//       ...Fonts.font600,
//       ...Fonts.mediumFontSize,
//       color: Colors.lightGrey,
//       textAlign: 'right',
//     },
//     text: {
//       ...Fonts.font600,
//       ...Fonts.defaultFontSize,
//       color: Colors.white,
//       textAlign: 'right',
//     },
//     graphLabelContainerStyle: {
//       marginBottom: verticalScale(-20),
//       marginLeft: moderateScale(-22),
//       // position:"absolute"
//     },
//     graphLabelMarkerTextStyle: {
//       ...Fonts.sz9,
//       ...Fonts.font500Italic,
//       color: Colors.white,
//       zIndex: 10001,
//     },
//     graphLabelContainerWithoutValue: {
//       marginBottom: verticalScale(16),
//       marginLeft: moderateScale(-22),
//       // position:"absolute"
//     },
//   });

// export default useBudgetStyles;






import { View, Text, StyleSheet } from 'react-native';
import React from 'react';
import { ThemeColors, ThemeFonts, ThemeLayout } from '../../../theme/theme.type';
import { useTheme } from '../../../hooks';
import { moderateScale, scale, verticalScale } from '../../../theme/scale';
import { isPlatformIos } from '../../../utils/helper';

const useBudgetStyles = () => {
  const { Colors, Fonts, Layout } = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  return { styles };
};

const stylesFn = (
  Colors: ThemeColors,
  Fonts: ThemeFonts,
  Layout: ThemeLayout,
) =>
  StyleSheet.create({
    nodata: {
      ...Fonts.font500,
      ...Fonts.smallFontSize,
      ...Fonts.textCenter,
      color: Colors.lightGrey,
    },
    budgetHeaderText: {
      ...Fonts.font500,
      ...Fonts.defaultFontSize,
      color: Colors.primaryColor,
      marginTop: 15,
      marginLeft: 10,
    },
    budgetItemBox: {
      backgroundColor: Colors.black50,
      paddingVertical: 15,
      paddingHorizontal: 15,
      borderRadius: 20,
      marginBottom: 20,
    },
    button: {
      paddingVertical: 3,
      paddingHorizontal: 15,
      borderWidth: 1,
    },
    budgetItems: {
      marginTop: 10,
      marginBottom: 15,
    },
    budgetItem: {
      ...Layout.row,
      ...Layout.alignItemsCenter,
      ...Layout.justifyContentBetween,
      marginBottom: 10,
    },
    budgetItemText: {
      ...Fonts.font500,
      ...Fonts.defaultFontSize,
      color: Colors.white,
    },
    budgetItemLine: {
      ...Layout.fill,
      borderBottomWidth: 1,
      borderBottomColor: Colors.grey,
      borderStyle: isPlatformIos() ? 'solid' : 'dashed',
      borderRadius: 20,
      marginHorizontal: 10,
    },

    chartContainer: { paddingBottom: scale(20) },
    heading: {
      ...Fonts.font500,
      ...Fonts.mediumFontSize,
      color: Colors.white,
    },
    subHeading: {
      ...Fonts.font500,
      ...Fonts.smallFontSize,
      color: Colors.white,
    },
    dropdown: {
      ...Layout.row,
      ...Layout.alignItemsCenter,
      ...Layout.justifyContentBetween,
      marginTop: 10,
    },
    legend: {
      ...Layout.rowHCenter,
      marginTop: verticalScale(5),
    },
    legendBox: {
      height: scale(10),
      width: scale(10),
      borderRadius: scale(5),
    },
    legendText: {
      ...Fonts.font500,
      ...Fonts.sz10,
      color: Colors.white,
      marginLeft: 5,
    },

    tavleContainer: {
      marginTop: 15,
      paddingBottom: scale(10),
    },
    rowBox: {
      borderBottomWidth: 1,
      borderBottomColor: Colors.backgroundColor2,
      marginBottom: 8,
      paddingBottom: 8,
    },
    headerText: {
      ...Fonts.font600,
      ...Fonts.mediumFontSize,
      color: Colors.lightGrey,
      textAlign: 'right',
    },
    text: {
      ...Fonts.font600,
      ...Fonts.defaultFontSize,
      color: Colors.white,
      textAlign: 'right',
    },
    graphLabelContainerStyle: {
      marginBottom: verticalScale(-20),
      marginLeft: moderateScale(-22),
      // position:"absolute"
    },
    graphLabelMarkerTextStyle: {
      ...Fonts.sz8,
      ...Fonts.font400Italic,
      color: Colors.lighterGrey,
      zIndex: 10001,
    },
    graphLabelContainerWithoutValue: {
      marginBottom: verticalScale(16),
      marginLeft: moderateScale(-22),
      // position:"absolute"
    },
    historyItem: {
      width: "100%",
      marginBottom: 0,
      flexDirection: "row",
      borderBottomWidth: 1,
      // backgroundColor: 'red',
      paddingVertical: verticalScale(16),
    },
    historyCategory: {
      ...Fonts.font500,
      ...Fonts.defaultFontSize,
      color: Colors.white,
    },
    historyNetChange: {
      ...Fonts.font600,
      ...Fonts.defaultFontSize,
    },
    historyBudgetChange: {
      ...Fonts.font500,
      ...Fonts.sz12,
      color: Colors.white,
    },
    historyReason: {
      ...Fonts.font400,
      ...Fonts.sz12,
      color: Colors.lightGrey,
      // marginTop: verticalScale(4),
      // marginBottom: verticalScale(4),
    },
    historyDate: {
      ...Fonts.font400,
      ...Fonts.sz11,
      color: Colors.lightGrey,
    },
  });

export default useBudgetStyles;
