import React from 'react';
import {View, Text, ScrollView, StyleSheet, TouchableOpacity} from 'react-native';
import {useTheme} from '../../../../hooks';
import {scale, verticalScale} from '../../../../theme/scale';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../../../theme/theme.type';
import {
  ErrorIconDisplay,
  ErrorSuggestions,
  getErrorDetails,
  mapPlaidErrorToErrorType,
} from './index';
import {PlaidError} from '../../types/commonTypes';
import {Refresh} from '../../assets';

interface FetchErrorStateProps {
  error: PlaidError | null;
  onRetry?: () => void;
}

const FetchErrorState: React.FC<FetchErrorStateProps> = ({error, onRetry}) => {
  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  if (!error) return null;

  const errorType = mapPlaidErrorToErrorType(error);
  const errorDetails = getErrorDetails({
    errorType,
    customErrorMessage: error.errorMessage || error.displayMessage,
    colors: {
      lightRed: Colors.lightRed,
      darkOrange: Colors.darkOrange,
      orange: Colors.orange,
      primaryColor: Colors.primaryColor,
      backgroundColor2: Colors.backgroundColor2,
      textGrey: Colors.textGrey,
      darkGrey: Colors.darkGrey,
    },
  });

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}>
      <ErrorIconDisplay
        iconName={errorDetails.icon}
        iconColor={errorDetails.color}
        backgroundColor={errorDetails.bgColor}
      />

      <View style={styles.content}>
        <Text style={styles.title}>{errorDetails.title}</Text>
        <Text style={styles.message}>{errorDetails.message}</Text>

        <ErrorSuggestions suggestions={errorDetails.suggestions} />

        {onRetry && errorDetails.retryable && (
          <TouchableOpacity
            style={styles.retryButton}
            onPress={onRetry}
            activeOpacity={0.7}>
            <Refresh size={20} color={Colors.white} />
            <Text style={styles.retryButtonText}>Try Again</Text>
          </TouchableOpacity>
        )}
      </View>
    </ScrollView>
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
    contentContainer: {
      paddingVertical: verticalScale(20),
      paddingHorizontal: scale(20),
    },
    content: {
      marginTop: verticalScale(20),
      paddingHorizontal: scale(10),
    },
    title: {
      ...Fonts.sz22,
      ...Fonts.font600,
      color: Colors.white,
      textAlign: 'center',
      marginBottom: verticalScale(16),
    },
    message: {
      ...Fonts.sz12,
      ...Fonts.font400,
      color: Colors.textGrey,
      textAlign: 'center',
      marginBottom: verticalScale(24),
    },
    retryButton: {
      ...Layout.row,
      ...Layout.alignItemsCenter,
      ...Layout.justifyContentCenter,
      backgroundColor: Colors.primaryColor,
      paddingHorizontal: scale(24),
      paddingVertical: verticalScale(12),
      borderRadius: scale(100),
      marginTop: verticalScale(30),
      gap: scale(8),
    },
    retryButtonText: {
      ...Fonts.sz16,
      ...Fonts.font600,
      color: Colors.white,
    },
  });

export default FetchErrorState;

