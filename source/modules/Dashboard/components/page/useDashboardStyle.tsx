// import {View, Text, StyleSheet} from 'react-native';
// import React from 'react';
// import {isPlatformIos} from '../../../Auth/Index';
// import {useTheme} from '../../../../hooks';
// import {scale, moderateScale} from '../../../../theme/scale';
// import {
//   ThemeColors,
//   ThemeFonts,
//   ThemeLayout,
// } from '../../../../theme/theme.type';

// const useDashboardStyle = () => {
//   const {Layout, Fonts, Colors} = useTheme();
//   const styles = React.useMemo(
//     () => styleFn(Layout, Fonts, Colors),
//     [Layout, Fonts, Colors],
//   );

//   return {styles};
// };

// const styleFn = (Layout: ThemeLayout, Fonts: ThemeFonts, Colors: ThemeColors) =>
//   StyleSheet.create({
//     container: {
//       flex: 1,
//       paddingBottom: scale(30),
//     },
//     welcomeSection: {
//       ...Layout.row,
//       height: scale(70),
//       paddingHorizontal: moderateScale(20),
//     },
//     nameContainer: {
//       flex: 0.5,
//       ...Layout.justifyContentCenter,
//     },
//     trendIndicatiorContainer: {
//       flex: 0.5,
//       ...Layout.justifyContentCenter,
//       ...Layout.alignItemsEnd,
//     },
//     welcomeText: {
//       ...Fonts.sz15,
//       ...Fonts.font500,
//       color: Colors.white,
//     },
//     nameText: {
//       ...Fonts.sz24,
//       ...Fonts.font700,
//       color: Colors.white,
//     },
//     trendIndicatior: {
//       width: scale(168),
//       height: scale(35),
//       ...Layout.justifyContentCenter,
//       ...Layout.alignItemsCenter,
//       backgroundColor: Colors.backgroundColor,
//       borderRadius: scale(50),
//     },
//     trendIndicatorText: {
//       ...Fonts.sz12,
//       ...Fonts.font500,
//       color: Colors.white,
//     },

//     // monthly card listing
//     cardContainer: {
//       width: scale(151),
//       height: scale(85),
//       borderRadius: scale(20),
//       marginRight: scale(8),
//       backgroundColor: Colors.darkGrey,
//       paddingHorizontal: scale(12),
//       paddingVertical: scale(10),
//     },
//     cardMonthText: {
//       ...Fonts.sz14,
//       ...Fonts.font600,
//       color: Colors.white,
//       marginLeft: scale(8),
//     },
//     budgetAndExpensesDetailsContainer: {
//       flex: 1,
//       ...Layout.row,
//       ...Layout.justifyContentEvenly,
//       ...Layout.alignItemsCenter,
//       // backgroundColor:"red"
//     },
//     cardCategoryText: {
//       ...Fonts.sz11,
//       ...Fonts.font500,
//       color: Colors.white,
//     },
//     cardAmountText: {
//       ...Fonts.sz14,
//       ...Fonts.font600,
//       color: Colors.white,
//     },
//     cardSeprator: {
//       width: 3,
//       height: scale(29),
//       marginHorizontal: scale(3),
//       backgroundColor: Colors.primaryColor,
//       ...Layout.alignItemSelfCenter,
//     },
//     budgetSectionContainer: {
//       marginTop: 25,
//       height: scale(201),
//       borderBottomWidth: 1,
//       marginHorizontal: scale(20),
//       borderBottomColor: Colors.backgroundColor2,
//     },
//     budgetSectionHeadingAndDropdownContainer: {
//       ...Layout.row,
//       ...Layout.justifyContentBetween,
//     },
//     dropdownStyle: {
//       paddingVertical: 5,
//       paddingHorizontal: 10,
//       paddingRight: 0,
//     },
//     dropdownContainerStyle: {
//       width: scale(100),
//       backgroundColor: Colors.backgroundColor,
//       borderRadius: 50,
//     },
//     budgetGraphSectionContainer: {
//       flex: 1,
//       ...Layout.row,
//       marginTop: scale(10),
//     },
//     sectionHeadingContainer: {
//       ...Layout.row,
//       ...Layout.justifyContentBetween,
//     },
//     sectionHeadingText: {
//       ...Fonts.sz15,
//       ...Fonts.font600,
//       color: Colors.white,
//     },
//     graphItemsContainer: {
//       flex: 0.5,
//       ...Layout.row,
//       ...Layout.justifyContentAround,
//       ...Layout.alignItemsCenter,
//     },
//     graphItemHeading: {
//       ...Fonts.sz10,
//       ...Fonts.font600,
//       color: Colors.white,
//     },
//     graphItemAmount: {
//       ...Fonts.sz14,
//       ...Fonts.font700,
//       color: Colors.white,
//     },
//     iconContainer: {
//       width: scale(35),
//       height: scale(35),
//       borderRadius: scale(35),
//       marginTop: scale(5),
//       ...Layout.colCenter,
//     },

//     // Debt status
//     debtSectionContainer: {
//       marginTop: scale(20),
//       marginHorizontal: 20,
//       height: scale(216),
//       borderBottomWidth: 1,
//       borderBottomColor: Colors.backgroundColor2,
//       // overflow:"hidden"
//     },
//     sectionHeadingUnderlineText: {
//       ...Fonts.sz12,
//       ...Fonts.textDecorationUnderline,
//       color: Colors.primaryColor,
//     },
//     remainingDebtAndInterestContainer: {
//       ...Layout.row,
//       ...Layout.justifyContentBetween,
//       ...Layout.alignItemsCenter,
//     },
//     remainingDebtAndInterestItem: {
//       width: '47%',
//       height: scale(85),
//       backgroundColor: Colors.backgroundColor2,
//       borderRadius: scale(20),
//       ...Layout.justifyContentEvenly,
//       ...Layout.alignItemsStart,
//       paddingLeft: scale(14),
//       paddingVertical: scale(12),
//     },
//     remainingDebtAndInterestItemSkeleted: {
//       width: '47%',
//       height: scale(68),
//       backgroundColor: Colors.backgroundColor2,
//       borderRadius: scale(20),
//       ...Layout.justifyContentCenter,
//       paddingLeft: scale(14),
//     },
//     remainingDebtText: {
//       ...Fonts.sz11,
//       ...Fonts.font500,
//       color: Colors.white,
//     },
//     remainingDebtHeadingText: {
//       ...Fonts.sz11,
//       ...Fonts.font500,
//       color: Colors.white,
//       marginTop: scale(10),
//     },
//     remainingAmountText: {
//       ...Fonts.sz20,
//       ...Fonts.font600,
//       color: Colors.white,
//     },
//     remainingDebtAmountText: {
//       ...Fonts.sz20,
//       ...Fonts.font600,
//       color: Colors.white,
//     },
//     savedInterestText: {
//       ...Fonts.sz11,
//       ...Fonts.font500Italic,
//       color: Colors['#BBBBBB'],
//       marginTop: scale(6),
//     },
//     savedInterestTextSkeleton: {
//       width: scale(250),
//       height: scale(16),
//       marginTop: scale(10),
//     },
//     monthAndSavedAmountText: {
//       color: Colors.primaryColor,
//       fontSize: scale(15),
//     },
//     estimatedTimeText: {
//       ...Fonts.sz11,
//       ...Fonts.font500,
//       color: Colors.white,
//       ...Fonts.font500Italic,
//       marginBottom: 5,
//     },
//     remainingAmountTextSkeleton: {
//       width: scale(150),
//       height: scale(30),
//     },
//     estimatedTimeTextSkeleton: {
//       width: scale(300),
//       height: scale(16),
//       marginBottom: scale(10),
//     },

//     // Upcoming Bills
//     upcomingBillSectionContainer: {
//       marginTop: scale(20),
//       marginHorizontal: 20,
//       height: scale(170),
//       borderBottomWidth: 1,
//       borderBottomColor: Colors.backgroundColor2,
//     },
//     billItemContainer: {
//       width: '100%',
//       marginTop: scale(10),
//       height: isPlatformIos() ? scale(118) : scale(125),
//       backgroundColor: Colors.backgroundColor2,
//       borderRadius: scale(20),
//       paddingHorizontal: scale(16),
//       paddingVertical: scale(10),
//       ...Layout.justifyContentEvenly,
//       ...Layout.alignItemsStart,
//     },
//     billHeadingContainer: {
//       // flex:0.2,
//       flexDirection: 'row',
//       alignItems: 'center',
//     },
//     billHeadingText: {
//       color: Colors.white,
//       ...Fonts.mediumFontSize,
//       ...Fonts.font500,
//     },
//     billTypeTextContainer: {
//       backgroundColor: Colors.black50,
//       paddingHorizontal: scale(12),
//       paddingVertical: scale(3),
//       justifyContent: 'center',
//       // height:scale(16),
//       borderRadius: scale(20),
//       marginHorizontal: scale(3),
//     },
//     billTypeText: {
//       color: Colors.white,
//       ...Fonts.sz10,
//       ...Fonts.font500,
//       backgroundColor: Colors.black50,
//       paddingHorizontal: scale(12),
//       paddingVertical: scale(2),
//       borderRadius: scale(20),
//       marginHorizontal: scale(3),
//     },
//     billDetailsTextContainer: {
//       flexDirection: 'row',
//       //justifyContent: 'center',
//       //height: scale(28),
//     },
//     billDetailsText: {
//       ...Fonts.font500Italic,
//       ...Fonts.sz11,
//       color: Colors.mediumGrey,
//     },
//     billPriceContainer: {
//       flexDirection: 'row',
//       marginTop: scale(5),
//     },
//     priceAndDueDateContainer: {
//       flex: 0.5,
//       justifyContent: 'center',
//     },
//     priceText: {
//       ...Fonts.sz20,
//       ...Fonts.font600,
//       marginBottom: scale(-5),
//       color: 'white',
//     },
//     dateText: {
//       ...Fonts.sz10,
//       ...Fonts.font500,
//       color: Colors.white,
//     },
//     editAndMarkAsPaidContainer: {
//       flex: 0.5,
//       ...Layout.row,
//       ...Layout.center,
//       ...Layout.justifyContentEvenly,
//     },
//     editIconButton: {
//       height: scale(20),
//       paddingHorizontal: scale(12),
//       ...Layout.center,
//       borderRadius: scale(20),
//       backgroundColor: Colors.primaryColor,
//     },
//     markAsPaidText: {
//       ...Fonts.extraSmallFontSize,
//       ...Fonts.font500,
//     },

//     // Recent Expenses Section

//     recentExpensesSectionContainer: {
//       marginTop: scale(20),
//       marginHorizontal: moderateScale(20),
//     },
//     recentExpensesItemContainer: {
//       ...Layout.row,
//       height: scale(38),
//       marginVertical: scale(5),
//     },
//     wrenchContainer: {
//       flex: 0.15,
//     },
//     wrenchIconContainer: {
//       width: scale(38),
//       height: scale(38),
//       borderRadius: scale(38),
//       borderWidth: 1,
//       borderColor: Colors.backgroundColor2,
//       ...Layout.colCenter,
//     },
//     expensesDetailsContainer: {
//       flex: 0.65,
//       ...Layout.justifyContentCenter,
//     },
//     recentExpencesText: {
//       ...Fonts.sz12,
//       ...Fonts.font500,
//       color: Colors.textGrey,
//     },
//     recentExpense: {
//       ...Fonts.sz10,
//       ...Fonts.font500Italic,
//       color: Colors['#BBBBBB'],
//     },
//     recentExpenseAmountContainer: {
//       flex: 0.2,
//       ...Layout.justifyContentCenter,
//       ...Layout.alignItemsEnd,
//     },
//     recentExpensesAmountText: {
//       ...Fonts.sz12,
//       ...Fonts.font500,
//       color: Colors.white,
//     },
//     noRecentExpensesContainer: {
//       height: scale(160),
//       justifyContent: 'center',
//       alignItems: 'center',
//     },
//     noRecentExpenseText: {
//       ...Fonts.font500,
//       ...Fonts.sz12,
//       color: Colors.white,
//     },
//   });

// export default useDashboardStyle;
