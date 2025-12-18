import React from 'react';
import {View, Text, StyleSheet} from 'react-native';

import {useTheme} from '../../../hooks';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../../theme/theme.type';
import {scale, verticalScale} from '../../../theme/scale';
import {formatCurrency} from '../../../utils/formattedText';
import DebtProgressBar from './DebtProgressBar';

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

  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  const {name, paidAmount, totalAmount, percentage, color} = item;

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
      // paddingHorizontal: scale(16),
      paddingVertical: verticalScale(14),
      // marginBottom: verticalScale(16),
      // backgroundColor: Colors.backgroundColor2,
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
