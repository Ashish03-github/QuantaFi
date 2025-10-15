import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {useTheme} from '../../../../hooks';
import {scale, verticalScale} from '../../../../theme/scale';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../../../theme/theme.type';

interface DuplicateStatisticsProps {
  totalDuplicates: number;
  highConfidence: number;
  mediumConfidence: number;
}

const DuplicateStatistics: React.FC<DuplicateStatisticsProps> = ({
  totalDuplicates,
  highConfidence,
  mediumConfidence,
}) => {
  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  return (
    <View style={styles.statsHeader}>
      <View style={styles.statsHeaderItem}>
        <Text style={styles.statsHeaderValue}>{totalDuplicates}</Text>
        <Text style={styles.statsHeaderLabel}>Total Duplicates</Text>
      </View>
      <View style={styles.statsHeaderItem}>
        <Text style={[styles.statsHeaderValue, {color: Colors.green}]}>
          {highConfidence}
        </Text>
        <Text style={styles.statsHeaderLabel}>High Confidence</Text>
      </View>
      <View style={styles.statsHeaderItem}>
        <Text style={[styles.statsHeaderValue, {color: Colors.primaryColor}]}>
          {mediumConfidence}
        </Text>
        <Text style={styles.statsHeaderLabel}>Medium</Text>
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
    statsHeader: {
      ...Layout.row,
      ...Layout.justifyContentBetween,
      backgroundColor: Colors.backgroundColor2,
      borderRadius: scale(16),
      padding: scale(16),
      marginHorizontal: scale(16),
      marginTop: verticalScale(16),
      marginBottom: verticalScale(16),
    },
    statsHeaderItem: {
      ...Layout.alignItemsCenter,
      flex: 1,
    },
    statsHeaderValue: {
      ...Fonts.sz24,
      ...Fonts.font700,
      color: Colors.white,
      marginBottom: verticalScale(4),
    },
    statsHeaderLabel: {
      ...Fonts.sz12,
      ...Fonts.font400,
      color: Colors.textGrey,
      textAlign: 'center',
    },
  });

export default DuplicateStatistics;

