import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {useTheme} from '../../../../hooks';
import {scale, verticalScale} from '../../../../theme/scale';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../../../theme/theme.type';

interface TransactionDuplicateAlertProps {
  duplicateCount: number;
  onReview: () => void;
}

const TransactionDuplicateAlert: React.FC<TransactionDuplicateAlertProps> = ({
  duplicateCount,
  onReview,
}) => {
  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  if (duplicateCount === 0) {
    return null;
  }

  return (
    <View style={styles.duplicateAlertBanner}>
      <Icon name="alert" size={18} color={Colors.orange} />
      <Text style={styles.duplicateAlertText}>
        {duplicateCount} potential duplicate{duplicateCount > 1 ? 's' : ''}{' '}
        detected
      </Text>
      <TouchableOpacity onPress={onReview} activeOpacity={0.7}>
        <Text style={styles.duplicateAlertAction}>Review</Text>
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
    duplicateAlertBanner: {
      ...Layout.row,
      ...Layout.alignItemsCenter,
      backgroundColor: 'rgba(255, 123, 1, 0.1)',
      borderRadius: scale(12),
      padding: scale(12),
      marginBottom: verticalScale(12),
      gap: scale(8),
      borderWidth: 0,
      borderBottomWidth: 1,
      borderBottomColor: 'rgba(255, 123, 1, 0.15)',
    },
    duplicateAlertText: {
      ...Fonts.sz12,
      ...Fonts.font400,
      color: Colors.orange,
      flex: 1,
    },
    duplicateAlertAction: {
      ...Fonts.sz12,
      ...Fonts.font500,
      color: Colors.orange,
      textDecorationLine: 'none',
    },
  });

export default TransactionDuplicateAlert;

