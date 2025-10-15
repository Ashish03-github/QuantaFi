/**
 * Enhanced PlaidErrorScreen
 * Includes reconnection-specific error handling
 */

import React, {useState} from 'react';
import {View, Text, ScrollView, TouchableOpacity, ActivityIndicator} from 'react-native';
import {Content, Button} from '../../../components/common';
import useBankAccountsStyles from '../styles/useBankAccountsStyles';
import {useNavigation} from '@react-navigation/native';
import {DrawerNavigation} from '../../../navigation';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {useTheme} from '../../../hooks';
import useReconnectBank from '../hooks/useReconnectBank';

interface PlaidErrorScreenProps {
  route?: {
    params?: {
      errorType?:
        | 'connection'
        | 'authentication'
        | 'server'
        | 'timeout'
        | 'item_login_required'
        | 'invalid_credentials'
        | 'institution_down'
        | 'mfa_required'
        | 'general';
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
  const {styles} = useBankAccountsStyles();
  const {Colors} = useTheme();
  const navigation = useNavigation<DrawerNavigation>();
  const [showTechnicalDetails, setShowTechnicalDetails] = useState(false);

  const errorType = route?.params?.errorType || 'general';
  const customErrorMessage = route?.params?.errorMessage;
  const errorCode = route?.params?.errorCode;
  const institutionName = route?.params?.institutionName;
  const timestamp = route?.params?.timestamp || new Date().toLocaleString();
  const onRetry = route?.params?.onRetry;
  const technicalDetails = route?.params?.technicalDetails;

  // Reconnection for item_login_required
  const {initiateReconnection, isReconnecting} = useReconnectBank();
  const itemId = (route?.params as any)?.itemId;
  const institutionId = (route?.params as any)?.institutionId;
  const isReconnectionError = errorType === 'item_login_required';

  const getErrorDetails = () => {
    switch (errorType) {
      case 'connection':
        return {
          title: 'Connection Failed',
          message:
            customErrorMessage ||
            'Unable to establish a connection to your bank. Please check your internet connection and try again.',
          icon: 'wifi-off',
          color: Colors.lightRed,
          bgColor: Colors.darkOrange,
          suggestions: [
            'Verify your internet connection is stable',
            'Disable VPN if enabled',
            'Try switching between WiFi and mobile data',
            'Check if your firewall is blocking the connection',
          ],
          retryable: true,
        };
      case 'authentication':
      case 'invalid_credentials':
        return {
          title: 'Invalid Credentials',
          message:
            customErrorMessage ||
            'The username or password you entered is incorrect. Please verify your credentials and try again.',
          icon: 'lock-alert',
          color: Colors.orange,
          bgColor: Colors.darkOrange,
          suggestions: [
            'Double-check your username and password',
            'Make sure Caps Lock is off',
            'Verify your account is not locked',
            'Reset your password through your bank if needed',
            "Ensure you're using your online banking credentials",
          ],
          retryable: true,
        };
      case 'item_login_required':
        return {
          title: 'Login Required',
          message:
            customErrorMessage ||
            'Your bank requires you to log in again. This may be due to a password change or security update.',
          icon: 'login',
          color: Colors.primaryColor,
          bgColor: Colors.backgroundColor2,
          suggestions: [
            'Log in with your current bank credentials',
            'Update your password if recently changed',
            'Complete any required security verification',
            'Check for notifications from your bank',
          ],
          retryable: true,
        };
      case 'institution_down':
        return {
          title: 'Bank Unavailable',
          message:
            customErrorMessage ||
            `${
              institutionName || 'Your bank'
            } is currently experiencing technical difficulties. Please try again later.`,
          icon: 'server-off',
          color: Colors.textGrey,
          bgColor: Colors.darkGrey,
          suggestions: [
            'Wait 15-30 minutes and try again',
            "Check your bank's website or app for status updates",
            "Verify the issue isn't with your bank account",
            'Try again during off-peak hours',
          ],
          retryable: true,
        };
      case 'server':
        return {
          title: 'Server Error',
          message:
            customErrorMessage ||
            'Our servers are currently experiencing issues. We apologize for the inconvenience.',
          icon: 'server-network-off',
          color: Colors.lightRed,
          bgColor: Colors.darkOrange,
          suggestions: [
            'Wait a few minutes and try again',
            'Check our status page for updates',
            'Clear app cache and retry',
            'Contact support if the problem persists',
          ],
          retryable: true,
        };
      case 'timeout':
        return {
          title: 'Request Timeout',
          message:
            customErrorMessage ||
            'The connection request took too long to complete. This could be due to slow network or bank server issues.',
          icon: 'clock-alert-outline',
          color: Colors.orange,
          bgColor: Colors.darkOrange,
          suggestions: [
            'Ensure you have a stable internet connection',
            'Try again with a better network signal',
            'Close other apps using bandwidth',
            'Wait a few minutes before retrying',
          ],
          retryable: true,
        };
      case 'mfa_required':
        return {
          title: 'Additional Verification Required',
          message:
            customErrorMessage ||
            'Your bank requires additional authentication. Please have your MFA device ready.',
          icon: 'two-factor-authentication',
          color: Colors.primaryColor,
          bgColor: Colors.backgroundColor2,
          suggestions: [
            'Have your authentication device ready',
            'Check for SMS or email codes',
            'Use your authenticator app if applicable',
            'Ensure you can receive notifications from your bank',
          ],
          retryable: true,
        };
      default:
        return {
          title: 'Connection Error',
          message:
            customErrorMessage ||
            'An unexpected error occurred while connecting to your bank account. Please try again.',
          icon: 'alert-circle-outline',
          color: Colors.lightRed,
          bgColor: Colors.darkOrange,
          suggestions: [
            'Try connecting again',
            'Verify your bank credentials are correct',
            "Check if your account is accessible via your bank's app",
            'Contact support if the issue continues',
          ],
          retryable: true,
        };
    }
  };

  const errorDetails = getErrorDetails();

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
      // Navigate to dedicated reconnect screen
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
        <View style={styles.statusIconContainer}>
          <View
            style={[
              styles.statusIconBackground,
              {backgroundColor: errorDetails.bgColor},
            ]}>
            <Icon
              name={errorDetails.icon}
              size={80}
              color={errorDetails.color}
            />
          </View>
        </View>

        <View style={styles.statusContentContainer}>
          <Text style={styles.statusTitleText}>{errorDetails.title}</Text>

          <Text style={styles.statusMessageText}>{errorDetails.message}</Text>

          {/* Error Details Box */}
          {/* <View style={styles.errorDetailsBox}>
            {institutionName && (
              <View style={styles.errorDetailItem}>
                <Icon name="bank" size={18} color={Colors.lightRed} />
                <View style={styles.errorDetailTextContainer}>
                  <Text style={styles.errorDetailLabel}>Institution</Text>
                  <Text style={styles.errorDetailValue}>{institutionName}</Text>
                </View>
              </View>
            )}

            {errorCode && (
              <View style={styles.errorDetailItem}>
                <Icon name="code-tags" size={18} color={Colors.orange} />
                <View style={styles.errorDetailTextContainer}>
                  <Text style={styles.errorDetailLabel}>Error Code</Text>
                  <Text style={styles.errorDetailValue}>{errorCode}</Text>
                </View>
              </View>
            )}

            <View style={styles.errorDetailItem}>
              <Icon name="clock-outline" size={18} color={Colors.textGrey} />
              <View style={styles.errorDetailTextContainer}>
                <Text style={styles.errorDetailLabel}>Occurred At</Text>
                <Text style={styles.errorDetailValue}>{timestamp}</Text>
              </View>
            </View>

            <View style={styles.errorDetailItem}>
              <Icon
                name="sync"
                size={18}
                color={errorDetails.retryable ? Colors.green : Colors.grey}
              />
              <View style={styles.errorDetailTextContainer}>
                <Text style={styles.errorDetailLabel}>Retryable</Text>
                <Text
                  style={[
                    styles.errorDetailValue,
                    {
                      color: errorDetails.retryable
                        ? Colors.green
                        : Colors.grey,
                    },
                  ]}>
                  {errorDetails.retryable
                    ? 'Yes - You can try again'
                    : 'Manual intervention required'}
                </Text>
              </View>
            </View>
          </View> */}

          {/* Technical Details (Collapsible) */}
          {technicalDetails && (
            <View style={styles.technicalDetailsContainer}>
              <TouchableOpacity
                onPress={() => setShowTechnicalDetails(!showTechnicalDetails)}
                style={styles.technicalDetailsHeader}>
                <Icon
                  name="information-outline"
                  size={16}
                  color={Colors.textGrey}
                />
                <Text style={styles.technicalDetailsHeaderText}>
                  Technical Details
                </Text>
                <Icon
                  name={showTechnicalDetails ? 'chevron-up' : 'chevron-down'}
                  size={20}
                  color={Colors.textGrey}
                />
              </TouchableOpacity>
              {showTechnicalDetails && (
                <View style={styles.technicalDetailsContent}>
                  <Text style={styles.technicalDetailsText}>
                    {technicalDetails}
                  </Text>
                </View>
              )}
            </View>
          )}

          {/* Suggestions */}
          <View style={styles.errorSuggestionsContainer}>
            <View style={styles.suggestionsTitleContainer}>
              <Icon
                name="lightbulb-on-outline"
                size={20}
                color={Colors.primaryColor}
              />
              <Text style={styles.errorSuggestionsTitle}>
                Troubleshooting Steps:
              </Text>
            </View>
            {errorDetails.suggestions.map((suggestion, index) => (
              <View key={index} style={styles.errorSuggestionItem}>
                <View style={styles.suggestionNumber}>
                  <Text style={styles.suggestionNumberText}>{index + 1}</Text>
                </View>
                <Text style={styles.errorSuggestionText}>{suggestion}</Text>
              </View>
            ))}
          </View>

          {/* Help Section */}
          <View style={styles.errorHelpContainer}>
            <Icon name="shield-check" size={16} color={Colors.green} />
            <Text style={styles.errorHelpText}>
              Your data is secure. This error does not affect your account
              security.
            </Text>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.statusButtonsContainer}>
          {isReconnectionError ? (
            <Button
              label={isReconnecting ? 'Reconnecting...' : 'Reconnect Bank'}
              withGradient={true}
              onPress={handleReconnect}
              disabled={isReconnecting}
              textStyle={styles.statusButtonTextStyle}
              style={styles.statusPrimaryButton}
              icon={
                isReconnecting ? (
                  <ActivityIndicator size="small" color={Colors.white} />
                ) : (
                  <Icon name="refresh" size={20} color={Colors.white} />
                )
              }
            />
          ) : errorDetails.retryable ? (
            <Button
              label="Retry Connection"
              withGradient={true}
              onPress={handleTryAgain}
              textStyle={styles.statusButtonTextStyle}
              style={styles.statusPrimaryButton}
              icon={<Icon name="refresh" size={20} color={Colors.white} />}
            />
          ) : null}

          {/* <View style={styles.errorSecondaryButtonsRow}>
            <Button
              label="Go Back"
              withGradient={false}
              onPress={handleGoBack}
              textStyle={styles.statusSecondaryButtonTextStyle}
              containerStyle={styles.errorHalfButton}
              style={styles.statusSecondaryButton}
            />
            
            <Button
              label="Get Help"
              withGradient={false}
              onPress={handleContactSupport}
              textStyle={styles.statusSecondaryButtonTextStyle}
              containerStyle={styles.errorHalfButton}
              style={styles.statusSecondaryButton}
            />
          </View> */}
        </View>
      </ScrollView>
    </Content>
  );
};

export default PlaidErrorScreen;
