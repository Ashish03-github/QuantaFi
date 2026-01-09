import React from 'react';
import {useTheme} from '../../../hooks';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../../theme/theme.type';
import {StyleSheet} from 'react-native';
import {scale, verticalScale} from '../../../theme/scale';
import {SCREEN_HEIGHT} from '../../../theme/layout';
import {isPlatformIos} from '../../../utils/helper';

const useDebtStyle = () => {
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
    addDebtButton: {
      backgroundColor: Colors.primaryColor,
      ...Layout.colCenter,
      borderRadius: scale(50),
      paddingHorizontal: scale(16),
      paddingVertical: scale(6),
      ...Layout.selfEnd,
    },
    addDebtButtonSkeleton: {
      width: scale(130),
      height: scale(38),
      ...Layout.selfEnd,
    },
    addDebtText: {
      ...Fonts.font500,
      ...Fonts.defaultFontSize,
      color: Colors.black,
    },
    tabContainer: {
      ...Layout.row,
      ...Layout.fullWidth,
      ...Layout.alignItemsCenter,
      height: scale(53),
      marginTop: scale(16),
      borderRadius: scale(30),
      backgroundColor: Colors.black,
      ...Layout.justifyContentAround,
    },
    tabContainerSkeleton: {
      ...Layout.fullWidth,
      ...Layout.row,
      height: scale(53),
      marginTop: scale(16),
      borderRadius: scale(20),
    },
    tabItemStyle: {
      paddingVertical: 8,
      paddingHorizontal: scale(64),
      backgroundColor: Colors.primaryColor,
      ...Layout.colCenter,
    },
    button: {
      // marginHorizontal:0,
      paddingHorizontal: isPlatformIos() ? scale(25) : 0,
      paddingVertical: scale(7),
      borderWidth: 1,
    },
    remainingDebtAndInterestContainer: {
      ...Layout.row,
      ...Layout.justifyContentBetween,
      ...Layout.alignItemsCenter,
    },
    remainingDebtAndInterestItem: {
      width: '47%',
      height: scale(68),
      backgroundColor: Colors.backgroundColor2,
      borderRadius: scale(20),
      justifyContent: 'center',
      paddingLeft: scale(14),
    },
    remainingDebtAndInterestItemSkeleted: {
      width: '47%',
      height: scale(68),
      backgroundColor: Colors.backgroundColor2,
      borderRadius: scale(20),
      ...Layout.justifyContentCenter,
      paddingLeft: scale(14),
    },
    remainingDebtText: {
      ...Fonts.sz11,
      ...Fonts.font500,
      color: Colors.white,
    },
    remainingAmountText: {
      ...Fonts.sz20,
      ...Fonts.font600,
      color: Colors.white,
    },
    estimatedTimeText: {
      ...Fonts.sz11,
      ...Fonts.font500,
      color: Colors.white,
      marginTop: scale(6),
      ...Fonts.font500Italic,
    },
    estimatedTimeTextSkeleton: {
      width: scale(300),
      height: scale(16),
      marginTop: scale(12),
    },
    savedInterestText: {
      ...Fonts.sz11,
      ...Fonts.font500Italic,
      color: Colors.white,
    },
    savedInterestTextSkeleton: {
      width: scale(250),
      height: scale(16),
      marginTop: scale(10),
    },
    monthAndSavedAmountText: {
      color: Colors.primaryColor,
      fontSize: scale(15),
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
      height: SCREEN_HEIGHT * 0.6,
      ...Layout.colCenter,
    },
    messageText: {
      ...Fonts.sz12,
      ...Fonts.font500,
      color: Colors.white,
    },
    remainingDebtAndInterestItemContainer: {
      marginTop: scale(14),
      borderBottomWidth: 1,
      borderBottomColor: Colors.backgroundColor2,
      paddingBottom: scale(10),
      marginBottom: scale(10),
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
    categoryContainer: {
      flex: 0.47,
      height: 40,
      flexDirection: 'row-reverse',
    },
    debtItemContainer: {
      width: '100%',
      marginTop: scale(10),
      height: scale(90),
      backgroundColor: Colors.backgroundColor2,
      borderRadius: scale(20),
      paddingHorizontal: scale(16),
      paddingVertical: scale(10),
    },
    monthlyHeadingText: {
      color: Colors.white,
      ...Fonts.sz15,
      ...Fonts.font600,
      marginTop: scale(10),
    },
    tableHeadingText: {
      color: Colors.textGrey,
      ...Fonts.sz15,
      ...Fonts.font600,
    },
    headingContainer: {
      ...Layout.row,
      height: scale(32),
      marginTop: scale(10),
      borderBottomWidth: 1,
      borderBottomColor: Colors.backgroundColor2,
    },
    monthHeadingContainer: {
      flex: 0.5,
      ...Layout.justifyContentCenter,
    },
    principleAndInterestContainer: {
      flex: 0.5,
      ...Layout.row,
    },
    principleContainer: {
      flex: 0.5,
      ...Layout.colCenter,
    },
    paymentSheduleTextName: {
      color: Colors.white,
      ...Fonts.sz13,
      // ...Fonts.font600,
    },
    paymentSheduleText: {
      ...Fonts.sz13,
      ...Fonts.font400,
      color: Colors.white,
    },
    billHeadingContainer: {
      // flex:0.2,
      ...Layout.row,
      ...Layout.alignItemsCenter,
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
      flexDirection: 'row',
      justifyContent: 'center',
      height: scale(18),
    },
    billDetailsText: {
      ...Fonts.font500Italic,
      ...Fonts.sz11,
      color: Colors.mediumGrey,
    },
    billPriceContainer: {
      flexDirection: 'row',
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
      ...Fonts.sz8,
      ...Fonts.font500,
      color: Colors.white,
    },
    editAndMarkAsPaidContainer: {
      flex: 0.5,
      ...Layout.row,
      ...Layout.center,
      ...Layout.justifyContentEvenly,
    },
    editIconButton: {
      ...Layout.center,
      paddingVertical: scale(4),
      borderRadius: scale(20),
      paddingHorizontal: scale(12),
      backgroundColor: Colors.primaryColor,
    },
    markAsPaidText: {
      ...Fonts.extraSmallFontSize,
      ...Fonts.font500,
    },
    sortingDropdwonContainer: {
      position: 'absolute',
      marginTop: scale(20),
      zIndex: 10,
      backgroundColor: Colors.backgroundColor2,
      borderRadius: scale(20),
      width: scale(120),
      height: scale(80),
    },
    sortOptionButton: {
      flex: 1,
    },
    sortOptionText: {
      ...Fonts.smallFontSize,
      ...Fonts.font500,
    },
    noPaymentScheduleContainer: {
      height: scale(160),
      ...Layout.justifyContentCenter,
      ...Layout.alignItemsCenter,
    },
    noPaymentScheduleText: {
      ...Fonts.sz12,
      ...Fonts.font500,
      color: Colors.white,
    },

    // Milestone styles
    milestoneCard: {
      width: '100%',
      backgroundColor: Colors.backgroundColor2,
      borderRadius: scale(20),
      paddingHorizontal: scale(16),
      paddingVertical: scale(16),
      marginBottom: scale(12),
    },
    milestoneHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: scale(8),
    },
    milestoneTitle: {
      ...Fonts.defaultFontSize,
      ...Fonts.font500,
      color: Colors.white,
      flex: 1,
    },
    milestoneProgressText: {
      ...Fonts.defaultFontSize,
      ...Fonts.font600,
      color: Colors.white,
      marginLeft: scale(8),
    },
    milestoneTargetText: {
      ...Fonts.sz12,
      ...Fonts.font400,
      color: Colors.white,
      marginTop: scale(8),
    },
    celebrationCard: {
      backgroundColor: Colors.backgroundColor2,
      borderRadius: scale(20),
      padding: scale(16),
      marginTop: verticalScale(16),
      flexDirection: 'row',
      alignItems: 'center',
    },
    celebrationIconContainer: {
      position: 'relative',
      marginRight: scale(16),
    },
    confettiContainer: {
      position: 'absolute',
      top: -scale(5),
      left: -scale(5),
      flexDirection: 'row',
      gap: scale(4),
    },
    confettiDot: {
      width: scale(6),
      height: scale(6),
      borderRadius: scale(3),
    },
    celebrationTextContainer: {
      flex: 1,
    },
    celebrationTitle: {
      ...Fonts.defaultFontSize,
      ...Fonts.font700,
      color: Colors.white,
      marginBottom: scale(4),
    },
    celebrationMessage: {
      ...Fonts.smallFontSize,
      ...Fonts.font400,
      color: Colors.white,
    },
    emptyMilestoneContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: scale(40),
    },
    emptyMilestoneText: {
      ...Fonts.defaultFontSize,
      ...Fonts.font600,
      color: Colors.white,
      marginTop: verticalScale(20),
      textAlign: 'center',
    },
    emptyMilestoneSubtext: {
      ...Fonts.smallFontSize,
      ...Fonts.font400,
      color: Colors.textGrey,
      marginTop: verticalScale(8),
      textAlign: 'center',
    },

    payoffSimulatorContainer: {
      flex: 1,
    },
    instructionText: {
      color: Colors.white,
      ...Fonts.sz14,
      ...Fonts.font400,
      textAlign: 'center',
      marginTop: scale(10),
      marginBottom: scale(16),
    },
    paymentAmountDisplay: {
      ...Fonts.font500,
      fontSize: scale(32),
      textAlign: 'center',
      color: Colors.white,
      marginVertical: scale(20),
    },
    sliderContainer: {
      width: '100%',
      paddingHorizontal: scale(10),
      marginVertical: scale(20),
    },
    sliderStyle: {
      width: '100%',
      height: scale(50),
    },
    planCardContainer: {
      flexDirection: 'row',
      width: '100%',
      marginTop: scale(20),
      gap: scale(16),
    },
    planCard: {
      flex: 1,
      padding: scale(16),
      minHeight: scale(100),
      borderRadius: scale(20),
      backgroundColor: Colors.backgroundColor2,
    },
    planCardLabel: {
      ...Fonts.sz16,
      ...Fonts.font500,
      ...Fonts.textCenter,
      marginBottom: scale(8),
      color: Colors.primaryColor,
    },
    planCardMonth: {
      color: Colors.white,
      fontSize: scale(22),
      ...Fonts.font600,
      ...Fonts.textCenter,
      marginBottom: scale(-4),
    },
    planCardYear: {
      ...Fonts.font600,
      ...Fonts.textCenter,
      fontSize: scale(16),
      color: Colors.white,
    },
    planCardInterest: {
      color: Colors.primaryColor,
      ...Fonts.sz12,
      ...Fonts.font400,
    },

    paymentHistoryContainer: {
      flex: 1,
      // marginHorizontal: scale(-10),
    },
    paymentHistoryHeader: {
      ...Layout.row,
      ...Layout.justifyContentBetween,
      ...Layout.alignItemsCenter,
      marginBottom: scale(16),
    },
    paymentHistoryDropdown: {
      // backgroundColor: Colors.backgroundColor2,
      // borderRadius: scale(20),
      // paddingHorizontal: scale(12),
      // paddingVertical: scale(6),
    },
    selectedTextStyle: {
      ...Fonts.sz10,
      ...Fonts.font500,
      color: Colors.white,
    },
    placeholderTextStyle: {
      ...Fonts.sz10,
      ...Fonts.font500,
      color: Colors.white,
    },
    paymentHistoryChartContainer: {
      marginTop: scale(16),
      marginBottom: scale(24),
    },
    paymentHistoryChartWrapper: {
      height: SCREEN_HEIGHT / 3,
      marginRight: scale(-16),
    },
    paymentHistoryChart: {
      height: SCREEN_HEIGHT / 3,
    },
    paymentHistoryLegend: {
      ...Layout.row,
      ...Layout.alignItemsEnd,
      ...Layout.justifyContentStart,
      marginTop: scale(20),
    },
    paymentHistoryLegendItem: {
      ...Layout.row,
      marginLeft: scale(16),
      ...Layout.alignItemsCenter,
    },
    paymentHistoryLegendDot: {
      width: scale(10),
      height: scale(10),
      borderRadius: scale(5),
    },
    paymentHistoryLegendText: {
      ...Fonts.sz12,
      ...Fonts.font500,
      color: Colors.white,
      marginLeft: scale(10),
    },
    paymentHistoryEmptyText: {
      ...Fonts.sz14,
      ...Fonts.font500,
      color: Colors.white,
      textAlign: 'center',
      marginTop: scale(40),
    },
    paymentDetailsContainer: {
      borderWidth: 1,
      padding: scale(16),
      marginTop: scale(16),
      marginBottom: scale(24),
      borderRadius: scale(20),
      paddingBottom: scale(10),
      borderColor: Colors.backgroundColor2,
      backgroundColor: Colors.backgroundColor2,
    },
    paymentDetailsTitle: {
      ...Fonts.sz16,
      ...Fonts.font600,
      color: Colors.white,
      marginBottom: scale(8),
    },
    paymentDetailsRow: {
      ...Layout.row,
      ...Layout.justifyContentBetween,
      ...Layout.alignItemsCenter,
      paddingVertical: scale(10),
    },
    paymentDetailsLabel: {
      ...Fonts.sz14,
      ...Fonts.font500,
      color: Colors.white,
    },
    paymentDetailsValue: {
      ...Fonts.sz14,
      ...Fonts.font600,
      color: Colors.white,
    },
    selectDropdownForMonth: {
      height: scale(28),
      paddingVertical: scale(5),
      paddingHorizontal: scale(10),
    },
  });

export default useDebtStyle;
