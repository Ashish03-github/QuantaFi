import React, {useMemo, useState} from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import {useNavigation} from '@react-navigation/native';

import {Content} from '../../../components/common';
import {useTheme} from '../../../hooks';
import {DrawerNavigation} from '../../../navigation';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../../theme/theme.type';
import {scale, verticalScale} from '../../../theme/scale';

type StrategyType = 'snowball' | 'avalanche';

interface StrategyCardData {
  id: StrategyType;
  name: string;
  totalInterest: string;
  payoffTime: string;
  motivationScore: string;
  isBestFit?: boolean;
}

const STRATEGIES: StrategyCardData[] = [
  {
    id: 'snowball',
    name: 'Snowball',
    totalInterest: '$4,300',
    payoffTime: '4 years',
    motivationScore: 'High',
    isBestFit: true,
  },
  {
    id: 'avalanche',
    name: 'Avalanche',
    totalInterest: '$3,800',
    payoffTime: '3 years',
    motivationScore: 'Medium',
  },
];

const StrategyRecommendations = () => {
  const navigation = useNavigation<DrawerNavigation>();
  const {Colors, Fonts, Layout} = useTheme();
  const styles = useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  const [selectedStrategy, setSelectedStrategy] =
    useState<StrategyType>('snowball');

  const handleApplyStrategy = () => {
    navigation.goBack();
  };

  return (
    <Content
      headerText="Smart Recommendations"
      onBackPress={() => navigation.goBack()}
      bottomButtonLabel="Apply Strategy"
      bottomButtonOnPress={handleApplyStrategy}>
      <View style={styles.container}>
        {STRATEGIES.map((strategy, index) => {
          return (
            <TouchableOpacity
              key={strategy.id}
              activeOpacity={0.9}
              onPress={() => setSelectedStrategy(strategy.id)}
              style={styles.cardWrapper}>
              <View
                style={[
                  styles.card,
                  index === 0 ? styles.cardLight : styles.cardDark,
                ]}>
                {strategy.isBestFit && (
                  <View style={styles.badgeContainer}>
                    <Text style={styles.badgeText}>Best Fit for You</Text>
                  </View>
                )}

                <Text style={styles.title}>{strategy.name}</Text>

                <View style={styles.row}>
                  <View style={styles.column}>
                    <Text style={styles.label}>Total Interest</Text>
                    <Text style={styles.value}>{strategy.totalInterest}</Text>
                  </View>

                  <View style={styles.column}>
                    <Text style={styles.label}>Payoff Time</Text>
                    <Text style={styles.value}>{strategy.payoffTime}</Text>
                  </View>
                </View>

                <View style={styles.motivationContainer}>
                  <Text style={styles.label}>Motivation Score</Text>
                  <Text style={styles.motivationValue}>
                    {strategy.motivationScore}
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          );
        })}
      </View>
    </Content>
  );
};

const stylesFn = (
  Colors: ThemeColors,
  Fonts: ThemeFonts,
  Layout: ThemeLayout,
) =>
  StyleSheet.create({
    container: {
      flex: 1,
      paddingTop: verticalScale(24),
      paddingBottom: verticalScale(8),
      gap: verticalScale(20),
    },
    cardWrapper: {
      borderRadius: scale(28),
    },
    card: {
      borderRadius: scale(16),
      paddingHorizontal: scale(20),
      paddingVertical: verticalScale(20),
    },
    cardLight: {
      backgroundColor: Colors.backgroundColor2,
    },
    cardDark: {
      borderWidth: 0.5,
      backgroundColor: Colors.backgroundColorDark,
      color: Colors.primaryColor,
    },
    badgeContainer: {
      ...Layout.alignSelfEnd,
      backgroundColor: Colors.primaryColor,
      borderBottomLeftRadius: scale(12),
      borderTopRightRadius: scale(12),
      paddingHorizontal: scale(14),
      paddingVertical: verticalScale(6),
      marginBottom: verticalScale(8),
      marginTop: verticalScale(-20),
      marginRight: scale(-20),
    },
    badgeText: {
      ...Fonts.sz12,
      ...Fonts.font500,
      color: Colors.white,
    },
    title: {
      ...Fonts.font600,
      ...Fonts.sz22,
      color: Colors.white,
      marginBottom: verticalScale(16),
    },
    row: {
      ...Layout.row,
      ...Layout.justifyContentBetween,
      marginBottom: verticalScale(16),
    },
    column: {
      flex: 1,
    },
    label: {
      ...Fonts.font400,
      ...Fonts.sz13,
      color: Colors.textGrey,
      marginBottom: verticalScale(4),
    },
    value: {
      ...Fonts.font600,
      ...Fonts.sz22,
      color: Colors.white,
    },
    motivationContainer: {
      marginTop: verticalScale(4),
    },
    motivationValue: {
      ...Fonts.font600,
      ...Fonts.sz18,
      color: Colors.white,
    },
  });

export default StrategyRecommendations;
