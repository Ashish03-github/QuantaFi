import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {useTheme} from '../../../../hooks';
import {scale, verticalScale} from '../../../../theme/scale';
import {
  ThemeColors,
  ThemeFonts,
  ThemeLayout,
} from '../../../../theme/theme.type';

interface PlaidSuccessMessageProps {
  onViewAccounts: () => void;
}

const PlaidSuccessMessage: React.FC<PlaidSuccessMessageProps> = ({
  onViewAccounts,
}) => {
  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  return (
    <View style={styles.successContainer}>
      <Icon name="check-circle" size={48} color={Colors.green} />
      <Text style={styles.successTitle}>Bank Account Connected!</Text>
      <Text style={styles.successMessage}>
        Your account has been securely linked and transactions are being
        imported.
      </Text>
      <TouchableOpacity
        style={styles.successButton}
        onPress={onViewAccounts}
        activeOpacity={0.7}>
        <Text style={styles.successButtonText}>View Accounts</Text>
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
    successContainer: {
      flex: 1,
      ...Layout.alignItemsCenter,
      ...Layout.justifyContentCenter,
      paddingVertical: verticalScale(40),
      backgroundColor: 'rgba(78, 210, 139, 0.05)',
      borderRadius: scale(16),
      marginHorizontal: scale(16),
    },
    successTitle: {
      ...Fonts.sz20,
      ...Fonts.font700,
      color: Colors.green,
      marginTop: verticalScale(16),
      marginBottom: verticalScale(8),
    },
    successMessage: {
      ...Fonts.sz14,
      ...Fonts.font400,
      color: Colors.textGrey,
      textAlign: 'center',
      paddingHorizontal: scale(40),
      marginBottom: verticalScale(20),
    },
    successButton: {
      backgroundColor: Colors.green,
      paddingHorizontal: scale(24),
      paddingVertical: verticalScale(12),
      borderRadius: scale(12),
    },
    successButtonText: {
      ...Fonts.sz15,
      ...Fonts.font600,
      color: Colors.white,
    },
  });

export default PlaidSuccessMessage;
