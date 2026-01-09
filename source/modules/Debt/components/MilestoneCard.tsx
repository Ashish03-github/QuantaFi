import {View, Text} from 'react-native';
import React from 'react';
import {useTheme} from '../../../hooks';
import {Milestone} from '../types';
import MilestoneProgressBar from './MilestoneProgressBar';
import {formatCurrency} from '../../../utils/formattedText';
import {scale} from '../../../theme/scale';
import {StyleSheet} from 'react-native';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../../theme/theme.type';

interface MilestoneCardProps {
  milestone: Milestone;
}

const MilestoneCard: React.FC<MilestoneCardProps> = ({milestone}) => {
  const {Colors, Fonts} = useTheme();

  const styles = React.useMemo(() => stylesFn(Colors, Fonts), [Colors, Fonts]);

  const formatTargetValue = () => {
    if (milestone.type === 'payment_count') {
      return `${milestone.targetValue} payment${
        milestone.targetValue !== 1 ? 's' : ''
      }`;
    }
    if (
      milestone.type === 'balance_threshold' ||
      milestone.type === 'custom_amount'
    ) {
      return formatCurrency(milestone.targetValue);
    }
    if (milestone.type === 'date_based') {
      if (milestone.targetDate) {
        const date = new Date(milestone.targetDate);
        return date.toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
        });
      }
      return 'No date set';
    }
    return formatCurrency(milestone.targetValue);
  };

  const getProgressPercentage = (): number => {
    const progress = milestone.progress;
    if (
      typeof progress !== 'number' ||
      isNaN(progress) ||
      !isFinite(progress)
    ) {
      return 0;
    }
    return Math.max(0, Math.min(100, Math.round(progress)));
  };

  const progressPercentage = getProgressPercentage();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{milestone.name}</Text>
        <Text style={styles.progressText}>{progressPercentage}%</Text>
      </View>
      <MilestoneProgressBar progress={progressPercentage} />
      <Text style={styles.targetText}>{formatTargetValue()}</Text>
    </View>
  );
};

const stylesFn = (Colors: ThemeColors, Fonts: ThemeFonts) =>
  StyleSheet.create({
    container: {
      width: '100%',
      borderRadius: scale(16),
      paddingHorizontal: scale(16),
      paddingVertical: scale(12),
      marginBottom: scale(12),
      backgroundColor: Colors.backgroundColor2,
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: scale(8),
    },
    title: {
      ...Fonts.font600,
      color: Colors.white,
      ...Fonts.defaultFontSize,
      flex: 1,
    },
    progressText: {
      ...Fonts.defaultFontSize,
      ...Fonts.font600,
      color: Colors.white,
      marginLeft: scale(8),
    },
    targetText: {
      ...Fonts.sz12,
      ...Fonts.font400,
      ...Fonts.textRight,
      color: Colors.white,
      marginTop: scale(8),
    },
  });

export default MilestoneCard;
