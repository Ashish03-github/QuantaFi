import React from 'react';
import {View, Text, ActivityIndicator, StyleSheet} from 'react-native';
import {useTheme} from '../../../../hooks';
import {scale, verticalScale} from '../../../../theme/scale';
import {
  ThemeColors,
  ThemeFonts,
  ThemeLayout,
} from '../../../../theme/theme.type';

const TransactionLoadingState: React.FC = () => {
  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  return (
    <View style={styles.container}>
      <View style={styles.transactionsLoadingContainer}>
        <ActivityIndicator size="large" color={Colors.primaryColor} />
        <Text style={styles.loadingText}>Loading transactions...</Text>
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
    container: {
      flex: 1,
      ...Layout.justifyContentCenter,
      ...Layout.alignItemsCenter,
    },
    transactionsLoadingContainer: {
      borderRadius: scale(20),
      ...Layout.alignItemsCenter,
      ...Layout.justifyContentCenter,
      marginVertical: verticalScale(10),
    },
    loadingText: {
      ...Fonts.sz12,
      ...Fonts.font500,
      color: Colors.primaryColor,
      marginTop: verticalScale(16),
      letterSpacing: 0.3,
    },
  });

export default TransactionLoadingState;
