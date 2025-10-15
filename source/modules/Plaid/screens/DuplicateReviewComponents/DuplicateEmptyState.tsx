import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {useTheme} from '../../../../hooks';
import {scale, verticalScale} from '../../../../theme/scale';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../../../theme/theme.type';
import {FilterType} from './DuplicateFilterTabs';

interface DuplicateEmptyStateProps {
  filter: FilterType;
}

const DuplicateEmptyState: React.FC<DuplicateEmptyStateProps> = ({filter}) => {
  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  const getMessage = () => {
    if (filter === 'all') {
      return 'All transactions are unique!';
    }
    return `No ${filter} confidence duplicates found`;
  };

  return (
    <View style={styles.emptyState}>
      <Icon name="check-circle" size={64} color={Colors.green} />
      <Text style={styles.emptyStateTitle}>No Duplicates Found</Text>
      <Text style={styles.emptyStateMessage}>{getMessage()}</Text>
    </View>
  );
};

const stylesFn = (
  Colors: ThemeColors,
  Fonts: ThemeFonts,
  Layout: ThemeLayout,
) =>
  StyleSheet.create({
    emptyState: {
      flex: 1,
      ...Layout.justifyContentCenter,
      ...Layout.alignItemsCenter,
      paddingVertical: verticalScale(60),
    },
    emptyStateTitle: {
      ...Fonts.sz20,
      ...Fonts.font700,
      color: Colors.white,
      marginTop: verticalScale(20),
      marginBottom: verticalScale(8),
    },
    emptyStateMessage: {
      ...Fonts.sz14,
      ...Fonts.font400,
      color: Colors.textGrey,
      textAlign: 'center',
    },
  });

export default DuplicateEmptyState;

