import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import {AlertCircleOutline, Refresh} from '../../assets';
import {useTheme} from '../../../../hooks';
import {scale, verticalScale} from '../../../../theme/scale';
import {
  ThemeColors,
  ThemeFonts,
  ThemeLayout,
} from '../../../../theme/theme.type';

interface TransactionErrorStateProps {
  errorMessage?: string;
  onRetry: () => void;
}

const TransactionErrorState: React.FC<TransactionErrorStateProps> = ({
  errorMessage,
  onRetry,
}) => {
  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  return (
    <View style={styles.emptyTransactionsState}>
      {/* <AlertCircleOutline size={64} color={Colors.lightRed} /> */}
      <Text style={styles.emptyTransactionsTitle}>Failed to Load</Text>
      <Text style={styles.emptyTransactionsMessage}>
        {errorMessage || 'Unable to fetch transactions'}
      </Text>
      {/* <TouchableOpacity
        style={styles.retryButton}
        onPress={onRetry}
        activeOpacity={0.7}>
        <Refresh size={20} color={Colors.white} />
        <Text style={styles.retryButtonText}>Retry</Text>
      </TouchableOpacity> */}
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
      // backgroundColor: 'rgba(136, 225, 250, 0.03)',
      borderRadius: scale(20),
      marginVertical: verticalScale(10),
      // borderWidth: 2,
      // borderStyle: 'dashed',
      // borderColor: 'rgba(255, 170, 155, 0.2)',
    },
    emptyTransactionsTitle: {
      ...Fonts.sz12,
      ...Fonts.font700,
      color: Colors.white,
      // marginTop: verticalScale(20),
      // marginBottom: verticalScale(10),
      letterSpacing: 0.5,
    },
    emptyTransactionsMessage: {
      ...Fonts.sz10,
      ...Fonts.font400,
      color: Colors.textGrey,
      textAlign: 'center',
      paddingHorizontal: scale(50),
      // lineHeight: scale(22),
      letterSpacing: 0.2,
    },
    retryButton: {
      ...Layout.row,
      ...Layout.alignItemsCenter,
      backgroundColor: Colors.primaryColor,
      paddingHorizontal: scale(24),
      paddingVertical: verticalScale(12),
      borderRadius: scale(12),
      marginTop: verticalScale(20),
      gap: scale(8),
      shadowColor: Colors.primaryColor,
      shadowOffset: {
        width: 0,
        height: 4,
      },
      shadowOpacity: 0.3,
      shadowRadius: 8,
      elevation: 5,
    },
    retryButtonText: {
      ...Fonts.sz15,
      ...Fonts.font700,
      color: Colors.backgroundColor,
      letterSpacing: 0.5,
    },
  });

export default TransactionErrorState;
