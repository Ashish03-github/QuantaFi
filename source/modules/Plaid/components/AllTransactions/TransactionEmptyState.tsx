import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {useTheme} from '../../../../hooks';
import {scale, verticalScale} from '../../../../theme/scale';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../../../theme/theme.type';

interface TransactionEmptyStateProps {
  onImportPress?: () => void;
}

const TransactionEmptyState: React.FC<TransactionEmptyStateProps> = ({
  onImportPress,
}) => {
  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  return (
    <View style={styles.emptyTransactionsState}>
      <Icon name="receipt-text-outline" size={64} color={Colors.textGrey} />
      <Text style={styles.emptyTransactionsTitle}>No Transactions Yet</Text>
      <Text style={styles.emptyTransactionsMessage}>
        Transactions will appear here once your account syncs
      </Text>
      {onImportPress && (
        <TouchableOpacity
          style={styles.importSuggestButton}
          onPress={onImportPress}
          activeOpacity={0.7}>
          <Icon name="download" size={20} color={Colors.primaryColor} />
          <Text style={styles.importSuggestText}>Import Historical Data</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const stylesFn = (
  Colors: ThemeColors,
  Fonts: ThemeFonts,
  Layout: ThemeLayout,
) =>
  StyleSheet.create({
    emptyTransactionsState: {
      paddingVertical: verticalScale(60),
      ...Layout.alignItemsCenter,
      ...Layout.justifyContentCenter,
      backgroundColor: 'rgba(136, 225, 250, 0.03)',
      borderRadius: scale(20),
      marginVertical: verticalScale(10),
      borderWidth: 2,
      borderStyle: 'dashed',
      borderColor: 'rgba(136, 225, 250, 0.2)',
    },
    emptyTransactionsTitle: {
      ...Fonts.sz20,
      ...Fonts.font700,
      color: Colors.white,
      marginTop: verticalScale(20),
      marginBottom: verticalScale(10),
      letterSpacing: 0.5,
    },
    emptyTransactionsMessage: {
      ...Fonts.sz14,
      ...Fonts.font400,
      color: Colors.textGrey,
      textAlign: 'center',
      paddingHorizontal: scale(50),
      lineHeight: scale(22),
      letterSpacing: 0.2,
    },
    importSuggestButton: {
      ...Layout.row,
      ...Layout.alignItemsCenter,
      backgroundColor: 'rgba(136, 225, 250, 0.1)',
      paddingHorizontal: scale(20),
      paddingVertical: verticalScale(10),
      borderRadius: scale(12),
      marginTop: verticalScale(20),
      gap: scale(8),
      borderWidth: 1,
      borderColor: Colors.primaryColor,
    },
    importSuggestText: {
      ...Fonts.sz14,
      ...Fonts.font600,
      color: Colors.primaryColor,
    },
  });

export default TransactionEmptyState;

