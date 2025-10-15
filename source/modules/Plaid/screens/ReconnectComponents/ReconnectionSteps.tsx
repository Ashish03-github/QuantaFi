import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {useTheme} from '../../../../hooks';
import {scale, verticalScale} from '../../../../theme/scale';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../../../theme/theme.type';

interface ReconnectionStepsProps {
  steps: string[];
}

const ReconnectionSteps: React.FC<ReconnectionStepsProps> = ({steps}) => {
  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  return (
    <View style={styles.sectionContainer}>
      <View style={styles.sectionHeader}>
        <Icon name="format-list-numbered" size={20} color={Colors.primaryColor} />
        <Text style={styles.sectionTitle}>Reconnection Steps</Text>
      </View>

      {steps.map((step, index) => (
        <View key={index} style={styles.stepItem}>
          <View style={styles.stepNumber}>
            <Text style={styles.stepNumberText}>{index + 1}</Text>
          </View>
          <Text style={styles.stepText}>{step}</Text>
        </View>
      ))}
    </View>
  );
};

const stylesFn = (
  Colors: ThemeColors,
  Fonts: ThemeFonts,
  Layout: ThemeLayout,
) =>
  StyleSheet.create({
    sectionContainer: {
      backgroundColor: Colors.backgroundColor2,
      borderRadius: scale(16),
      padding: scale(16),
      marginBottom: verticalScale(20),
    },
    sectionHeader: {
      ...Layout.row,
      ...Layout.alignItemsCenter,
      marginBottom: verticalScale(16),
    },
    sectionTitle: {
      ...Fonts.sz16,
      ...Fonts.font600,
      color: Colors.white,
      marginLeft: scale(8),
    },
    stepItem: {
      ...Layout.row,
      marginBottom: verticalScale(12),
    },
    stepNumber: {
      width: scale(28),
      height: scale(28),
      borderRadius: scale(14),
      backgroundColor: Colors.primaryColor,
      ...Layout.justifyContentCenter,
      ...Layout.alignItemsCenter,
      marginRight: scale(12),
    },
    stepNumberText: {
      ...Fonts.sz14,
      ...Fonts.font600,
      color: Colors.backgroundColor,
    },
    stepText: {
      ...Fonts.sz14,
      ...Fonts.font400,
      color: Colors.white,
      flex: 1,
      lineHeight: scale(20),
    },
  });

export default ReconnectionSteps;

