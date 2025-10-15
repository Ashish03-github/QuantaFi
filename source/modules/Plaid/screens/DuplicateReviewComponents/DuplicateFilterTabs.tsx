import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import {useTheme} from '../../../../hooks';
import {scale, verticalScale} from '../../../../theme/scale';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../../../theme/theme.type';

export type FilterType = 'all' | 'high' | 'medium' | 'low';

interface DuplicateFilterTabsProps {
  selectedFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  counts: {
    all: number;
    high: number;
    medium: number;
    low: number;
  };
}

const DuplicateFilterTabs: React.FC<DuplicateFilterTabsProps> = ({
  selectedFilter,
  onFilterChange,
  counts,
}) => {
  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  const tabs: {key: FilterType; label: string}[] = [
    {key: 'all', label: `All (${counts.all})`},
    {key: 'high', label: `High (${counts.high})`},
    {key: 'medium', label: `Medium (${counts.medium})`},
    {key: 'low', label: `Low (${counts.low})`},
  ];

  return (
    <View style={styles.filterContainer}>
      {tabs.map(tab => (
        <TouchableOpacity
          key={tab.key}
          style={[
            styles.filterTab,
            selectedFilter === tab.key && styles.filterTabActive,
          ]}
          onPress={() => onFilterChange(tab.key)}
          activeOpacity={0.7}>
          <Text
            style={[
              styles.filterTabText,
              selectedFilter === tab.key && styles.filterTabTextActive,
            ]}>
            {tab.label}
          </Text>
        </TouchableOpacity>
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
    filterContainer: {
      ...Layout.row,
      ...Layout.justifyContentBetween,
      marginHorizontal: scale(16),
      marginBottom: verticalScale(16),
      gap: scale(8),
    },
    filterTab: {
      flex: 1,
      paddingVertical: verticalScale(10),
      paddingHorizontal: scale(12),
      borderRadius: scale(12),
      backgroundColor: Colors.backgroundColor2,
      ...Layout.alignItemsCenter,
      borderWidth: scale(2),
      borderColor: 'transparent',
    },
    filterTabActive: {
      backgroundColor: 'rgba(136, 225, 250, 0.15)',
      borderColor: Colors.primaryColor,
    },
    filterTabText: {
      ...Fonts.sz13,
      ...Fonts.font600,
      color: Colors.textGrey,
    },
    filterTabTextActive: {
      color: Colors.primaryColor,
    },
  });

export default DuplicateFilterTabs;

