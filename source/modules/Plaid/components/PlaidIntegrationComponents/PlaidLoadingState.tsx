import React from 'react';
import {View, Text, ActivityIndicator, StyleSheet} from 'react-native';
import {useTheme} from '../../../../hooks';
import {scale, verticalScale} from '../../../../theme/scale';
import {
  ThemeColors,
  ThemeFonts,
  ThemeLayout,
} from '../../../../theme/theme.type';

const PlaidLoadingState: React.FC = () => {
  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  return (
    <View style={styles.loadingContainer}>
      <ActivityIndicator size="large" color={Colors.primaryColor} />
      <Text style={styles.loadingText}>Loading bank accounts...</Text>
    </View>
  );
};

const stylesFn = (
  Colors: ThemeColors,
  Fonts: ThemeFonts,
  Layout: ThemeLayout,
) =>
  StyleSheet.create({
    loadingContainer: {
      flex: 1,
      ...Layout.alignItemsCenter,
      ...Layout.justifyContentCenter,
      paddingVertical: verticalScale(40),
    },
    loadingText: {
      ...Fonts.sz14,
      ...Fonts.font500,
      color: Colors.textGrey,
      marginTop: verticalScale(10),
    },
  });

export default PlaidLoadingState;
