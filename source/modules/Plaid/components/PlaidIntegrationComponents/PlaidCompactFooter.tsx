import React from 'react';
import {View, Text, TouchableOpacity, ActivityIndicator, StyleSheet} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {useTheme} from '../../../../hooks';
import {scale, verticalScale} from '../../../../theme/scale';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../../../theme/theme.type';

interface PlaidCompactFooterProps {
  hasMoreAccounts: boolean;
  totalAccountCount: number;
  isLinking: boolean;
  onViewAll: () => void;
  onAddMore: () => void;
}

const PlaidCompactFooter: React.FC<PlaidCompactFooterProps> = ({
  hasMoreAccounts,
  totalAccountCount,
  isLinking,
  onViewAll,
  onAddMore,
}) => {
  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  return (
    <View style={styles.compactFooter}>
      {hasMoreAccounts && (
        <TouchableOpacity
          style={styles.viewAllButton}
          onPress={onViewAll}
          activeOpacity={0.7}>
          <Text style={styles.viewAllButtonText}>
            View All Banks ({totalAccountCount})
          </Text>
          <Icon name="chevron-right" size={20} color={Colors.primaryColor} />
        </TouchableOpacity>
      )}

      <TouchableOpacity
        style={[
          styles.addMoreButton,
          {backgroundColor: isLinking ? Colors.grey : Colors.backgroundColor2},
        ]}
        onPress={onAddMore}
        disabled={isLinking}
        activeOpacity={0.7}>
        {isLinking ? (
          <ActivityIndicator size="small" color={Colors.white} />
        ) : (
          <>
            <Icon name="plus" size={20} color={Colors.primaryColor} />
            <Text style={styles.addMoreButtonText}>Add Another Bank</Text>
          </>
        )}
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
    compactFooter: {
      marginTop: verticalScale(16),
      gap: scale(12),
    },
    viewAllButton: {
      ...Layout.row,
      ...Layout.alignItemsCenter,
      ...Layout.justifyContentCenter,
      paddingVertical: verticalScale(12),
      borderTopWidth: scale(1),
      borderTopColor: 'rgba(136, 225, 250, 0.1)',
      gap: scale(6),
    },
    viewAllButtonText: {
      ...Fonts.sz14,
      ...Fonts.font600,
      color: Colors.primaryColor,
    },
    addMoreButton: {
      ...Layout.row,
      ...Layout.alignItemsCenter,
      ...Layout.justifyContentCenter,
      paddingVertical: verticalScale(12),
      borderRadius: scale(12),
      gap: scale(8),
    },
    addMoreButtonText: {
      ...Fonts.sz14,
      ...Fonts.font600,
      color: Colors.primaryColor,
    },
  });

export default PlaidCompactFooter;

