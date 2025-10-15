/**
 * ReconnectBankScreen
 * Guided reconnection flow with error explanations
 * Shows clear instructions for different reconnection scenarios
 */

import React from 'react';
import {View, Text, ScrollView, StyleSheet} from 'react-native';
import {Content, Button} from '../../../components/common';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {useTheme} from '../../../hooks';
import {scale, verticalScale} from '../../../theme/scale';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../../theme/theme.type';
import {useRoute, RouteProp, useNavigation} from '@react-navigation/native';
import useReconnectBank from '../hooks/useReconnectBank';
import {DrawerNavigation} from '../../../navigation';

type ReconnectBankScreenRouteParams = {
  itemId: string;
  institutionId: string;
  institutionName: string;
  reason?: 'expired_token' | 'changed_credentials' | 'bank_maintenance' | 'security_update';
};

const ReconnectBankScreen: React.FC = () => {
  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  const route = useRoute<RouteProp<{params: ReconnectBankScreenRouteParams}, 'params'>>();
  const navigation = useNavigation<DrawerNavigation>();
  const {initiateReconnection, isReconnecting, reconnectionState} = useReconnectBank();

  const {itemId, institutionId, institutionName, reason = 'expired_token'} = route.params || {};

  const getReconnectionDetails = () => {
    switch (reason) {
      case 'expired_token':
        return {
          title: 'Connection Expired',
          icon: 'clock-alert-outline',
          color: Colors.orange,
          description: `Your connection to ${institutionName} has expired. This is normal and happens for security reasons.`,
          steps: [
            'Click "Start Reconnection" below',
            'Log in to your bank using your current credentials',
            'Authorize QuantaFi to access your account',
            'Your historical data will be preserved',
          ],
          tips: [
            'Make sure you have your bank login credentials ready',
            'The reconnection process takes less than 2 minutes',
            'No data will be lost during this process',
          ],
        };

      case 'changed_credentials':
        return {
          title: 'Credentials Changed',
          icon: 'lock-reset',
          color: Colors.primaryColor,
          description: `Your login credentials for ${institutionName} have changed. Update them to continue syncing.`,
          steps: [
            'Click "Start Reconnection" below',
            'Enter your NEW bank login credentials',
            'Complete any security verification required',
            'Your account will reconnect automatically',
          ],
          tips: [
            'Use your current online banking username and password',
            'If you recently changed your password, use the new one',
            'Contact your bank if you\'ve forgotten your credentials',
          ],
        };

      case 'bank_maintenance':
        return {
          title: 'Bank Under Maintenance',
          icon: 'wrench-clock',
          color: Colors.textGrey,
          description: `${institutionName} is currently under maintenance. Please try reconnecting later.`,
          steps: [
            'Wait 15-30 minutes for maintenance to complete',
            'Check your bank\'s website or app for status updates',
            'Try the reconnection button below when ready',
            'Contact support if the issue persists beyond 24 hours',
          ],
          tips: [
            'Bank maintenance usually completes within a few hours',
            'Your data is safe and will sync once reconnected',
            'You can try reconnecting multiple times without penalty',
          ],
        };

      case 'security_update':
        return {
          title: 'Security Update Required',
          icon: 'shield-alert',
          color: Colors.green,
          description: `${institutionName} requires a security update to your connection.`,
          steps: [
            'Click "Start Reconnection" below',
            'Review and accept the updated security terms',
            'Complete multi-factor authentication if required',
            'Your connection will be secured with the latest protocols',
          ],
          tips: [
            'This update enhances your account security',
            'Your data remains encrypted throughout the process',
            'The update is required by your financial institution',
          ],
        };

      default:
        return {
          title: 'Reconnection Required',
          icon: 'alert-circle',
          color: Colors.lightRed,
          description: `${institutionName} needs to be reconnected.`,
          steps: [
            'Click "Start Reconnection" below',
            'Follow the authentication prompts',
            'Complete any required verification',
            'Your account will reconnect successfully',
          ],
          tips: [
            'Keep your bank credentials handy',
            'The process is secure and takes only a few minutes',
            'Contact support if you need assistance',
          ],
        };
    }
  };

  const details = getReconnectionDetails();

  const handleReconnect = async () => {
    const success = await initiateReconnection(itemId, institutionId);
    if (success) {
      // Navigation back will be handled by success callback
      navigation.goBack();
    }
  };

  const handleContactSupport = () => {
    navigation.navigate('MyProfile');
  };

  return (
    <Content headerText="Reconnect Bank" noBottom={true}>
      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.contentContainer}>
        {/* Header Icon */}
        <View style={styles.headerContainer}>
          <View style={[styles.iconBackground, {backgroundColor: `${details.color}20`}]}>
            <Icon name={details.icon} size={64} color={details.color} />
          </View>
          <Text style={styles.titleText}>{details.title}</Text>
          <Text style={styles.institutionName}>{institutionName}</Text>
        </View>

        {/* Description */}
        <View style={styles.sectionContainer}>
          <Text style={styles.descriptionText}>{details.description}</Text>
        </View>

        {/* Reconnection Steps */}
        <View style={styles.sectionContainer}>
          <View style={styles.sectionHeader}>
            <Icon name="format-list-numbered" size={20} color={Colors.primaryColor} />
            <Text style={styles.sectionTitle}>Reconnection Steps</Text>
          </View>

          {details.steps.map((step, index) => (
            <View key={index} style={styles.stepItem}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>{index + 1}</Text>
              </View>
              <Text style={styles.stepText}>{step}</Text>
            </View>
          ))}
        </View>

        {/* Tips */}
        <View style={styles.sectionContainer}>
          <View style={styles.sectionHeader}>
            <Icon name="lightbulb-on-outline" size={20} color={Colors.orange} />
            <Text style={styles.sectionTitle}>Helpful Tips</Text>
          </View>

          {details.tips.map((tip, index) => (
            <View key={index} style={styles.tipItem}>
              <Icon name="check-circle" size={16} color={Colors.green} />
              <Text style={styles.tipText}>{tip}</Text>
            </View>
          ))}
        </View>

        {/* Attempt Information */}
        {reconnectionState.attemptCount > 0 && (
          <View style={styles.attemptContainer}>
            <Icon name="information" size={16} color={Colors.primaryColor} />
            <Text style={styles.attemptText}>
              Attempt {reconnectionState.attemptCount} of 3
              {reconnectionState.maxAttemptsReached &&
                ' - Maximum attempts reached. Please contact support.'}
            </Text>
          </View>
        )}

        {/* Historical Data Guarantee */}
        <View style={styles.guaranteeContainer}>
          <Icon name="shield-check" size={20} color={Colors.green} />
          <View style={styles.guaranteeTextContainer}>
            <Text style={styles.guaranteeTitle}>Data Protection Guarantee</Text>
            <Text style={styles.guaranteeText}>
              All your historical transactions and account data will be preserved during
              reconnection. No information will be lost.
            </Text>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.buttonsContainer}>
          <Button
            label="Start Reconnection"
            withGradient={true}
            onPress={handleReconnect}
            disabled={isReconnecting || reconnectionState.maxAttemptsReached}
            style={styles.reconnectButton}
            icon={<Icon name="refresh" size={20} color={Colors.white} />}
          />

          {reconnectionState.maxAttemptsReached && (
            <Button
              label="Contact Support"
              withGradient={false}
              onPress={handleContactSupport}
              style={styles.supportButton}
              icon={<Icon name="help-circle" size={20} color={Colors.primaryColor} />}
            />
          )}

          <Button
            label="Back to Accounts"
            withGradient={false}
            onPress={() => navigation.goBack()}
            style={styles.backButton}
            textStyle={styles.backButtonText}
          />
        </View>
      </ScrollView>
    </Content>
  );
};

const stylesFn = (Colors: ThemeColors, Fonts: ThemeFonts, Layout: ThemeLayout) =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    contentContainer: {
      paddingHorizontal: scale(20),
      paddingBottom: verticalScale(40),
    },
    headerContainer: {
      ...Layout.alignItemsCenter,
      marginTop: verticalScale(20),
      marginBottom: verticalScale(30),
    },
    iconBackground: {
      width: scale(120),
      height: scale(120),
      borderRadius: scale(60),
      ...Layout.justifyContentCenter,
      ...Layout.alignItemsCenter,
      marginBottom: verticalScale(20),
    },
    titleText: {
      ...Fonts.sz24,
      ...Fonts.font700,
      color: Colors.white,
      textAlign: 'center',
      marginBottom: verticalScale(8),
    },
    institutionName: {
      ...Fonts.sz18,
      ...Fonts.font500,
      color: Colors.primaryColor,
      textAlign: 'center',
    },
    sectionContainer: {
      backgroundColor: Colors.backgroundColor2,
      borderRadius: scale(16),
      padding: scale(16),
      marginBottom: verticalScale(16),
    },
    sectionHeader: {
      ...Layout.row,
      ...Layout.alignItemsCenter,
      marginBottom: verticalScale(16),
    },
    sectionTitle: {
      ...Fonts.sz16,
      ...Fonts.font600,
      color: Colors.white,
      marginLeft: scale(10),
    },
    descriptionText: {
      ...Fonts.sz15,
      ...Fonts.font400,
      color: Colors.textGrey,
      lineHeight: scale(22),
    },
    stepItem: {
      ...Layout.row,
      ...Layout.alignItemsCenter,
      marginBottom: verticalScale(14),
    },
    stepNumber: {
      width: scale(28),
      height: scale(28),
      borderRadius: scale(14),
      backgroundColor: Colors.primaryColor,
      ...Layout.justifyContentCenter,
      ...Layout.alignItemsCenter,
      marginRight: scale(12),
    },
    stepNumberText: {
      ...Fonts.sz14,
      ...Fonts.font700,
      color: Colors.backgroundColor,
    },
    stepText: {
      ...Fonts.sz14,
      ...Fonts.font400,
      color: Colors.white,
      flex: 1,
      lineHeight: scale(20),
    },
    tipItem: {
      ...Layout.row,
      ...Layout.alignItemsCenter,
      marginBottom: verticalScale(10),
    },
    tipText: {
      ...Fonts.sz13,
      ...Fonts.font400,
      color: Colors.textGrey,
      marginLeft: scale(10),
      flex: 1,
      lineHeight: scale(18),
    },
    attemptContainer: {
      ...Layout.row,
      ...Layout.alignItemsCenter,
      backgroundColor: 'rgba(136, 225, 250, 0.1)',
      padding: scale(12),
      borderRadius: scale(8),
      marginBottom: verticalScale(16),
    },
    attemptText: {
      ...Fonts.sz13,
      ...Fonts.font500,
      color: Colors.primaryColor,
      marginLeft: scale(8),
      flex: 1,
    },
    guaranteeContainer: {
      ...Layout.row,
      backgroundColor: 'rgba(78, 210, 139, 0.1)',
      padding: scale(16),
      borderRadius: scale(12),
      marginBottom: verticalScale(24),
    },
    guaranteeTextContainer: {
      flex: 1,
      marginLeft: scale(12),
    },
    guaranteeTitle: {
      ...Fonts.sz14,
      ...Fonts.font600,
      color: Colors.green,
      marginBottom: verticalScale(4),
    },
    guaranteeText: {
      ...Fonts.sz12,
      ...Fonts.font400,
      color: Colors.green,
      lineHeight: scale(16),
    },
    buttonsContainer: {
      marginTop: verticalScale(10),
    },
    reconnectButton: {
      borderRadius: scale(100),
      marginBottom: verticalScale(12),
    },
    supportButton: {
      backgroundColor: Colors.backgroundColor2,
      borderRadius: scale(100),
      marginBottom: verticalScale(12),
    },
    backButton: {
      backgroundColor: Colors.backgroundColor2,
      borderRadius: scale(100),
    },
    backButtonText: {
      color: Colors.textGrey,
    },
  });

export default ReconnectBankScreen;

