import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import {useTheme} from '../../../../hooks';
import {scale, verticalScale} from '../../../../theme/scale';
import {
  ThemeColors,
  ThemeFonts,
  ThemeLayout,
} from '../../../../theme/theme.type';

export type TimeRange = '3months' | '6months';

interface TransactionTimeRangeFilterProps {
  selectedRange: TimeRange;
  onRangeChange: (range: TimeRange) => void;
}

const TransactionTimeRangeFilter: React.FC<TransactionTimeRangeFilterProps> = ({
  selectedRange,
  onRangeChange,
}) => {
  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  return (
    <View style={styles.filterButtonsContainer}>
      <TouchableOpacity
        style={[
          styles.filterButton,
          selectedRange === '3months' && styles.filterButtonActive,
        ]}
        onPress={() => onRangeChange('3months')}
        activeOpacity={0.7}>
        <Text
          style={[
            styles.filterButtonText,
            selectedRange === '3months' && styles.filterButtonTextActive,
          ]}>
          3 Months
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[
          styles.filterButton,
          selectedRange === '6months' && styles.filterButtonActive,
        ]}
        onPress={() => onRangeChange('6months')}
        activeOpacity={0.7}>
        <Text
          style={[
            styles.filterButtonText,
            selectedRange === '6months' && styles.filterButtonTextActive,
          ]}>
          6 Months
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const stylesFn = (
  Colors: ThemeColors,
  Fonts: ThemeFonts,
  Layout: ThemeLayout,
) =>
  StyleSheet.create({
    filterButtonsContainer: {
      gap: scale(8),
      ...Layout.row,
      // ...Layout.justifyContentBetween,
      marginBottom: verticalScale(12),
    },
    filterButton: {
      paddingVertical: verticalScale(6),
      paddingHorizontal: scale(25),
      borderRadius: scale(50),
      borderWidth: 1,
      borderColor: Colors.backgroundColor2,
      backgroundColor: Colors.backgroundColor2,
      ...Layout.alignItemsCenter,
      ...Layout.justifyContentCenter,
    },
    filterButtonActive: {
      borderColor: Colors.primaryColor,
      backgroundColor: 'rgba(136, 225, 250, 0.1)',
    },
    filterButtonText: {
      ...Fonts.sz12,
      ...Fonts.font500,
      color: Colors.white,
    },
    filterButtonTextActive: {
      color: Colors.primaryColor,
    },
  });

export default TransactionTimeRangeFilter;
