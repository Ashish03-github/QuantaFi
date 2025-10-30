import React from 'react';
import {View, Text, ActivityIndicator, StyleSheet} from 'react-native';
import {useTheme} from '../../../../hooks';
import {scale, verticalScale} from '../../../../theme/scale';
import {
  ThemeColors,
  ThemeFonts,
  ThemeLayout,
} from '../../../../theme/theme.type';

const AccountsLoadingState: React.FC = () => {
  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  return (
    <View style={styles.accountsListSection}>
      <View style={styles.simpleHeader}>
        <Text style={styles.simpleHeaderTitle}>Connected Accounts</Text>
      </View>
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Colors.primaryColor} />
        <Text style={styles.loadingText}>Loading accounts...</Text>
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
    accountsListSection: {
      marginHorizontal: scale(16),
      marginTop: verticalScale(20),
    },
    simpleHeader: {
      ...Layout.row,
      ...Layout.alignItemsCenter,
      ...Layout.justifyContentBetween,
      marginBottom: verticalScale(12),
    },
    simpleHeaderTitle: {
      ...Fonts.sz12,
      ...Fonts.font600,
      color: Colors.white,
    },
    loadingContainer: {
      paddingVertical: verticalScale(100),
      ...Layout.alignItemsCenter,
      ...Layout.justifyContentCenter,
      backgroundColor: 'rgba(136, 225, 250, 0.03)',
      borderRadius: scale(16),
    },
    loadingText: {
      ...Fonts.sz10,
      ...Fonts.font500,
      color: Colors.primaryColor,
      marginTop: verticalScale(12),
      letterSpacing: 0.3,
    },
  });

export default AccountsLoadingState;


