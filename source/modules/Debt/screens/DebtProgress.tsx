import React, {useMemo} from 'react';
import {View, StyleSheet, ScrollView} from 'react-native';
import {useNavigation} from '@react-navigation/native';

import {Content} from '../../../components/common';
import {useTheme} from '../../../hooks';
import {DrawerNavigation} from '../../../navigation';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../../theme/theme.type';
import {scale, verticalScale} from '../../../theme/scale';
import DebtProgressCard, {
  DebtProgressItem,
} from '../components/DebtProgressCard';

const MOCK_DEBT_PROGRESS: DebtProgressItem[] = [
  {
    id: '1',
    name: 'Credit Card',
    paidAmount: 600,
    totalAmount: 3000,
    percentage: 25,
    color: '#FF6B6B',
    isCompleted: false,
  },
  {
    id: '2',
    name: 'Student Loan',
    paidAmount: 7500,
    totalAmount: 15000,
    percentage: 50,
    color: '#FFC94A',
    isCompleted: false,
  },
  {
    id: '3',
    name: 'Student Loan',
    paidAmount: 24000,
    totalAmount: 24000,
    percentage: 100,
    color: '#4ADE80',
    isCompleted: true,
  },
];

const DebtProgress = () => {
  const navigation = useNavigation<DrawerNavigation>();
  const {Colors, Fonts, Layout} = useTheme();

  const styles = useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  return (
    <Content
      headerText="Debt Progress"
      bottomButtonLabel="View Milestones"
      onBackPress={() => navigation.goBack()}>
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}>
        <View style={styles.listContainer}>
          {MOCK_DEBT_PROGRESS.map(item => (
            <DebtProgressCard key={item.id} item={item} />
          ))}
        </View>
        <View style={{height: verticalScale(24)}} />
      </ScrollView>
    </Content>
  );
};

const stylesFn = (
  Colors: ThemeColors,
  Fonts: ThemeFonts,
  Layout: ThemeLayout,
) =>
  StyleSheet.create({
    scrollContainer: {
      paddingTop: verticalScale(12),
      paddingBottom: verticalScale(16),
    },
    title: {
      ...Fonts.sz20,
      ...Fonts.font600,
      color: Colors.white,
      marginBottom: verticalScale(4),
    },
    subtitle: {
      ...Fonts.sz12,
      ...Fonts.font400,
      color: Colors.textGrey,
      marginBottom: verticalScale(16),
    },
    listContainer: {
      ...Layout.fullWidth,
    },
    milestoneContainer: {
      marginTop: verticalScale(24),
      ...Layout.alignItemsCenter,
    },
    milestoneBadge: {
      position: 'absolute',
      left: scale(0),
      top: verticalScale(-10),
      backgroundColor: Colors.primaryColor,
      borderRadius: scale(40),
      paddingHorizontal: scale(16),
      paddingVertical: verticalScale(6),
      zIndex: 1,
    },
    milestoneBadgeText: {
      ...Fonts.sz10,
      ...Fonts.font700,
      color: Colors.black,
    },
    milestoneButton: {
      marginTop: verticalScale(24),
      ...Layout.fullWidth,
      borderRadius: scale(999),
      backgroundColor: Colors.primaryColor,
    },
    milestoneButtonText: {
      ...Fonts.sz14,
      ...Fonts.font600,
      color: Colors.black,
    },
  });

export default DebtProgress;
