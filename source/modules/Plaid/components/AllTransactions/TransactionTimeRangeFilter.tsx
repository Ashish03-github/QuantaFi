import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import {useTheme} from '../../../../hooks';
import {scale, verticalScale} from '../../../../theme/scale';
import {
  ThemeColors,
  ThemeFonts,
  ThemeLayout,
} from '../../../../theme/theme.type';
import DropdownComponent from '../../../../components/common/Dropdown';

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
      ...Layout.row,
      gap: scale(8),
    },
    filterButton: {
      paddingHorizontal: scale(16),
      paddingVertical: verticalScale(8),
      borderRadius: scale(30),
      backgroundColor: Colors.backgroundColor2,
      borderWidth: 1,
      borderColor: Colors.backgroundColor2,
      ...Layout.alignItemsCenter,
      ...Layout.justifyContentCenter,
    },
    filterButtonActive: {
      backgroundColor: Colors.primaryColor,
      borderColor: Colors.primaryColor,
    },
    filterButtonText: {
      ...Fonts.sz12,
      ...Fonts.font500,
      color: Colors.white,
    },
    filterButtonTextActive: {
      color: Colors.backgroundColor,
      ...Fonts.font600,
    },
  });

export default TransactionTimeRangeFilter;
