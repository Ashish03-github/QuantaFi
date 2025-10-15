import React from 'react';
import {View, Text, ActivityIndicator, StyleSheet} from 'react-native';
import {useTheme} from '../../../../hooks';
import {scale, verticalScale} from '../../../../theme/scale';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../../../theme/theme.type';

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
    },
    transactionsLoadingContainer: {
      paddingVertical: verticalScale(60),
      ...Layout.alignItemsCenter,
      ...Layout.justifyContentCenter,
      backgroundColor: 'rgba(136, 225, 250, 0.03)',
      borderRadius: scale(20),
      marginVertical: verticalScale(10),
    },
    loadingText: {
      ...Fonts.sz15,
      ...Fonts.font500,
      color: Colors.primaryColor,
      marginTop: verticalScale(16),
      letterSpacing: 0.3,
    },
  });

export default TransactionLoadingState;

