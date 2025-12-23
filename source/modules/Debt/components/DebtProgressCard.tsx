import React, {useEffect, useState, useCallback} from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {useFocusEffect} from '@react-navigation/native';

import {useTheme} from '../../../hooks';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../../theme/theme.type';
import {scale, verticalScale} from '../../../theme/scale';
import {formatCurrency} from '../../../utils/formattedText';
import DebtProgressBar from './DebtProgressBar';
import MilestoneBadge from './MilestoneBadge';

export type DebtProgressItem = {
  id: string;
  name: string;
  paidAmount: number;
  totalAmount: number;
  percentage: number;
  color: string;
  isCompleted: boolean;
};

interface DebtProgressCardProps {
  item: DebtProgressItem;
}

const DebtProgressCard: React.FC<DebtProgressCardProps> = ({item}) => {
  const {Colors, Fonts, Layout} = useTheme();
  const {name, paidAmount, totalAmount, percentage, color} = item;

  const [showHalfwayBadge, setShowHalfwayBadge] = useState(
    percentage >= 50 && percentage < 100,
  );
  const [showCompletedBadge, setShowCompletedBadge] = useState(
    percentage >= 100,
  );
  const [shouldAnimate, setShouldAnimate] = useState(false);

  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  const showBadges = useCallback(() => {
    if (percentage >= 50 && percentage < 100) {
      setShowHalfwayBadge(true);
    } else {
      setShowHalfwayBadge(false);
    }

    if (percentage >= 100) {
      setShowCompletedBadge(true);
    } else {
      setShowCompletedBadge(false);
    }
  }, [percentage]);

  useEffect(() => {
    showBadges();
  }, [showBadges]);

  useFocusEffect(
    useCallback(() => {
      setShouldAnimate(false);
      const timer = setTimeout(() => {
        setShouldAnimate(true);
      }, 50);

      showBadges();

      return () => {
        clearTimeout(timer);
        setShouldAnimate(false);
      };
    }, [showBadges]),
  );

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <Text style={styles.nameText}>{name}</Text>
        <Text style={styles.amountText}>
          {formatCurrency(paidAmount)} of {formatCurrency(totalAmount)}
        </Text>
      </View>

      <View style={styles.progressContainer}>
        <DebtProgressBar
          percentage={percentage}
          fillColor={color}
          height={scale(8)}
        />
        {showHalfwayBadge && (
          <MilestoneBadge
            type="halfway"
            position={50}
            percentage={percentage}
            visible={showHalfwayBadge}
            onHide={() => setShowHalfwayBadge(false)}
            shouldAnimate={shouldAnimate}
          />
        )}
        {showCompletedBadge && (
          <MilestoneBadge
            type="completed"
            position={100}
            percentage={percentage}
            visible={showCompletedBadge}
            onHide={() => setShowCompletedBadge(false)}
            shouldAnimate={shouldAnimate}
          />
        )}
      </View>

      <View style={styles.footerRow}>
        <Text style={styles.percentageText}>{percentage}%</Text>
      </View>
    </View>
  );
};

const stylesFn = (
  Colors: ThemeColors,
  Fonts: ThemeFonts,
  Layout: ThemeLayout,
) =>
  StyleSheet.create({
    card: {
      width: '100%',
      borderRadius: scale(20),
      paddingVertical: verticalScale(14),
      overflow: 'visible',
    },
    headerRow: {
      ...Layout.row,
      ...Layout.justifyContentBetween,
      ...Layout.alignItemsCenter,
      marginBottom: verticalScale(8),
    },
    nameText: {
      ...Fonts.defaultFontSize,
      ...Fonts.font600,
      color: Colors.white,
      flex: 1,
    },
    amountText: {
      ...Fonts.sz12,
      ...Fonts.font500,
      color: Colors.white,
      marginLeft: scale(8),
    },
    progressContainer: {
      marginTop: verticalScale(4),
      position: 'relative',
      overflow: 'visible',
    },
    footerRow: {
      marginTop: verticalScale(8),
    },
    percentageText: {
      ...Fonts.sz12,
      ...Fonts.font500,
      color: Colors.white,
    },
  });

export default DebtProgressCard;
