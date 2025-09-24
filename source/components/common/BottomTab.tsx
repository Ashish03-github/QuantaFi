import React from 'react';
import {Text, TouchableOpacity, StyleSheet} from 'react-native';
import {useNavigation, useRoute} from '@react-navigation/native';
import Animated, {FlipInXUp, FlipOutXDown} from 'react-native-reanimated';
import {DrawerNavigation} from '../../navigation';

import {
  BillsIcon,
  BudgetIcon,
  DashboardIcon,
  ExpensesIcon,
  SavingsIcon,
} from '../../../assets/icons';

import {useTheme} from '../../hooks';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../theme/theme.type';
import {btnOpacity} from '../../theme/variables';
import { moderateScale, verticalScale } from '../../theme/scale';

const BottomTab = () => {
  const navigation = useNavigation<DrawerNavigation>();
  const route = useRoute();
  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  const containerActiveStyle = styles.linkActive;
  const linkActiveStyle = styles.linkActiveText;
  const iconActiveStyle = Colors.backgroundColor;

  const savingsContainerColor =
    route.name === 'Savings' || route.name === 'GoalDetails'
      ? containerActiveStyle
      : styles.link;
  const savingsIconColor =
    route.name === 'Savings' || route.name === 'GoalDetails'
      ? iconActiveStyle
      : Colors.lightGrey;
  const savingsLinkTextStyle =
    route.name === 'Savings' || route.name === 'GoalDetails'
      ? linkActiveStyle
      : styles.linkText;

  const expensesContainerColor =
    route.name === 'Expenses' ? containerActiveStyle : styles.link;
  const expensesIconColor =
    route.name === 'Expenses' ? iconActiveStyle : Colors.lightGrey;
  const expensesLinkTextStyle =
    route.name === 'Expenses' ? linkActiveStyle : styles.linkText;

  const budgetContainerColor =
    route.name === 'Budget' ? containerActiveStyle : styles.link;
  const budgetIconColor =
    route.name === 'Budget' ? iconActiveStyle : Colors.lightGrey;
  const budgetLinkTextStyle =
    route.name === 'Budget' ? linkActiveStyle : styles.linkText;

  const dashboardContainerColor =
    route.name === 'Home' ? containerActiveStyle : styles.link;
  const dashboardIconColor =
    route.name === 'Home' ? iconActiveStyle : Colors.lightGrey;
  const dashboardLinkTextStyle =
    route.name === 'Home' ? linkActiveStyle : styles.linkText;

  const billsContainerColor =
    route.name === 'Bills' ? containerActiveStyle : styles.link;
  const billsIconColor =
    route.name === 'Bills' ? iconActiveStyle : Colors.lightGrey;
  const billsLinkTextStyle =
    route.name === 'Bills' ? linkActiveStyle : styles.linkText;

  return (
    <Animated.View
      // entering={FlipInXUp.delay(100)}
      // exiting={FlipOutXDown.delay(100)}
      testID='bottom-tab'
      style={[styles.container]}>
      <TouchableOpacity
        activeOpacity={btnOpacity}
        style={[savingsContainerColor]}
        onPress={() => navigation.navigate('Savings')}
      >
        <SavingsIcon color={savingsIconColor} />
        <Text numberOfLines={1} style={[savingsLinkTextStyle]}>Savings</Text>
      </TouchableOpacity>

      <TouchableOpacity
        activeOpacity={btnOpacity}
        style={[expensesContainerColor]}
        onPress={() => navigation.navigate('Expenses')}>
        <ExpensesIcon color={expensesIconColor} />
        <Text numberOfLines={1} style={[expensesLinkTextStyle]}>Expenses</Text>
      </TouchableOpacity>

      <TouchableOpacity
        activeOpacity={btnOpacity}
        style={[dashboardContainerColor]}
        onPress={() => navigation.navigate('Home')}>
        <DashboardIcon color={dashboardIconColor} />
        <Text numberOfLines={1} style={[dashboardLinkTextStyle]}>Dashboard</Text>
      </TouchableOpacity>

      <TouchableOpacity
        activeOpacity={btnOpacity}
        style={[budgetContainerColor]}
        onPress={() => navigation.navigate('Budget')}>
        <BudgetIcon color={budgetIconColor} />
        <Text numberOfLines={1} style={[budgetLinkTextStyle]}>Budget</Text>
      </TouchableOpacity>
      
      <TouchableOpacity
        activeOpacity={btnOpacity}
        style={[billsContainerColor]}
        onPress={() => navigation.navigate('Bills')}
      >
        <BillsIcon color={billsIconColor} />
        <Text numberOfLines={1} style={[billsLinkTextStyle]}>Bills</Text>
      </TouchableOpacity>
      {/* <TouchableOpacity
        style={[styles.link]}
        onPress={() => navigation.openDrawer()}>
        <MoreIcon color={Colors.lightGrey} />
        <Text style={[styles.linkText]}>More</Text>
      </TouchableOpacity> */}
    </Animated.View>
  );
};

const stylesFn = (
  Colors: ThemeColors,
  Fonts: ThemeFonts,
  Layout: ThemeLayout,
) =>
  StyleSheet.create({
    container: {
      position: 'absolute',
      bottom: verticalScale(15),
      left: moderateScale(15),
      right: moderateScale(15),
      borderRadius: 1000,
      paddingVertical: moderateScale(10),
      paddingHorizontal: moderateScale(8),
      backgroundColor: Colors.backgroundColor2,
      zIndex: 100,
      ...Layout.rowHCenter,
      ...Layout.justifyContentBetween,
      // ...Layout.justifyContentCenter, //new
    },
    link: {
      ...Layout.alignItemsCenter,
      backgroundColor: Colors.backgroundColor,
      paddingVertical: moderateScale(5),
      paddingHorizontal: moderateScale(10),
      borderRadius: 40,
      width: '20%',
    },
    linkActive: {
      ...Layout.alignItemsCenter,
      backgroundColor: Colors.primaryColor,
      paddingVertical: moderateScale(5),
      paddingHorizontal: moderateScale(10),
      borderRadius: 40,
      width: '20%',
    },
    linkText: {
      ...Fonts.font600,
      ...Fonts.sz8,
      color: Colors.lightGrey,
    },
    linkActiveText: {
      ...Fonts.font600,
      ...Fonts.sz8,
      color: Colors.backgroundColor,
    },
  });

export default BottomTab;
