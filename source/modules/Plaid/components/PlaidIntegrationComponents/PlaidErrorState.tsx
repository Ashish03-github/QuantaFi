import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {useTheme} from '../../../../hooks';
import {scale, verticalScale} from '../../../../theme/scale';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../../../theme/theme.type';

interface PlaidErrorStateProps {
  errorMessage: string;
  onRetry: () => void;
}

const PlaidErrorState: React.FC<PlaidErrorStateProps> = ({
  errorMessage,
  onRetry,
}) => {
  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  return (
    <View style={styles.errorContainer}>
      <Icon name="alert-circle" size={48} color={Colors.lightRed} />
      <Text style={styles.errorTitle}>Unable to Load Accounts</Text>
      <Text style={styles.errorMessage}>
        {errorMessage || 'Something went wrong'}
      </Text>
      <TouchableOpacity
        style={styles.retryButton}
        onPress={onRetry}
        activeOpacity={0.7}>
        <Icon name="refresh" size={20} color={Colors.white} />
        <Text style={styles.retryButtonText}>Retry</Text>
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
    errorContainer: {
      ...Layout.alignItemsCenter,
      ...Layout.justifyContentCenter,
      paddingVertical: verticalScale(40),
      paddingHorizontal: scale(20),
    },
    errorTitle: {
      ...Fonts.sz18,
      ...Fonts.font600,
      color: Colors.white,
      marginTop: verticalScale(16),
      marginBottom: verticalScale(8),
    },
    errorMessage: {
      ...Fonts.sz14,
      ...Fonts.font400,
      color: Colors.textGrey,
      textAlign: 'center',
      marginBottom: verticalScale(20),
    },
    retryButton: {
      ...Layout.row,
      ...Layout.alignItemsCenter,
      backgroundColor: Colors.primaryColor,
      paddingHorizontal: scale(24),
      paddingVertical: verticalScale(12),
      borderRadius: scale(12),
      gap: scale(8),
    },
    retryButtonText: {
      ...Fonts.sz15,
      ...Fonts.font600,
      color: Colors.white,
    },
  });

export default PlaidErrorState;

