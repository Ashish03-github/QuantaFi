/**
 * PlaidErrorScreen (Refactored)
 * Displays user-friendly error messages for Plaid connection failures
 * Includes reconnection-specific error handling
 */

import React from 'react';
import {View, Text, ScrollView, StyleSheet} from 'react-native';
import {Content} from '../../../components/common';
import {useNavigation} from '@react-navigation/native';
import {DrawerNavigation} from '../../../navigation';
import {useTheme} from '../../../hooks';
import useReconnectBank from '../hooks/useReconnectBank';
import {scale, verticalScale} from '../../../theme/scale';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../../theme/theme.type';
import {
  ErrorIconDisplay,
  ErrorSuggestions,
  ErrorActions,
} from './ErrorScreenComponents';
import {
  getErrorDetails,
  ErrorType,
} from './ErrorScreenComponents/errorDetailsHelper';

interface PlaidErrorScreenProps {
  route?: {
    params?: {
      errorType?: ErrorType;
      errorMessage?: string;
      errorCode?: string;
      institutionName?: string;
      timestamp?: string;
      onRetry?: () => void;
      technicalDetails?: string;
    };
  };
}

const PlaidErrorScreen: React.FC<PlaidErrorScreenProps> = ({route}) => {
  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );
  const navigation = useNavigation<DrawerNavigation>();

  const errorType = route?.params?.errorType || 'general';
  const customErrorMessage = route?.params?.errorMessage;
  const institutionName = route?.params?.institutionName;
  const onRetry = route?.params?.onRetry;

  // Reconnection for item_login_required
  const {initiateReconnection, isReconnecting} = useReconnectBank();
  const itemId = (route?.params as any)?.itemId;
  const institutionId = (route?.params as any)?.institutionId;
  const isReconnectionError = errorType === 'item_login_required';

  const errorDetails = getErrorDetails({
    errorType,
    customErrorMessage,
    institutionName,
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

  const handleTryAgain = () => {
    if (onRetry) {
      onRetry();
    } else {
      navigation.navigate('BankAccounts');
    }
  };

  const handleReconnect = async () => {
    if (itemId && institutionId) {
      await initiateReconnection(itemId, institutionId);
    } else if (institutionName) {
      navigation.navigate('ReconnectBank', {
        itemId: itemId || '',
        institutionId: institutionId || '',
        institutionName: institutionName,
        reason: 'expired_token',
      });
    }
  };

  const handleGoBack = () => {
    navigation.navigate('BankAccounts');
  };

  const handleContactSupport = () => {
    navigation.navigate('MyProfile');
  };

  return (
    <Content headerText="Connection Issue" noBottom={true}>
      <ScrollView
        style={styles.statusScreenContainer}
        showsVerticalScrollIndicator={false}>
        <ErrorIconDisplay
          iconName={errorDetails.icon}
          iconColor={errorDetails.color}
          backgroundColor={errorDetails.bgColor}
        />

        <View style={styles.statusContentContainer}>
          <Text style={styles.statusTitleText}>{errorDetails.title}</Text>
          <Text style={styles.statusMessageText}>{errorDetails.message}</Text>

          <ErrorSuggestions suggestions={errorDetails.suggestions} />
        </View>

        <ErrorActions
          isReconnectionError={isReconnectionError}
          onTryAgain={handleTryAgain}
          onReconnect={handleReconnect}
          onGoBack={handleGoBack}
          onContactSupport={handleContactSupport}
          isReconnecting={isReconnecting}
        />
      </ScrollView>
    </Content>
  );
};

const stylesFn = (
  Colors: ThemeColors,
  Fonts: ThemeFonts,
  Layout: ThemeLayout,
) =>
  StyleSheet.create({
    statusScreenContainer: {
      flex: 1,
      paddingVertical: scale(20),
    },
    statusContentContainer: {
      marginTop: verticalScale(20),
      paddingHorizontal: scale(10),
    },
    statusTitleText: {
      ...Fonts.sz28,
      ...Fonts.font600,
      color: Colors.white,
      textAlign: 'center',
      marginBottom: verticalScale(16),
    },
    statusMessageText: {
      ...Fonts.sz16,
      ...Fonts.font400,
      color: Colors.textGrey,
      textAlign: 'center',
      lineHeight: scale(24),
      marginBottom: verticalScale(24),
    },
  });

export default PlaidErrorScreen;
