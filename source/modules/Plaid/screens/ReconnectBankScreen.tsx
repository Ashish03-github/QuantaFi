/**
 * ReconnectBankScreen (Refactored)
 * Guided reconnection flow with error explanations
 * Shows clear instructions for different reconnection scenarios
 */

import React from 'react';
import {View, Text, ScrollView, StyleSheet} from 'react-native';
import {Content, Button} from '../../../components/common';
import {Information, Refresh} from '../assets';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {useTheme} from '../../../hooks';
import {scale, verticalScale} from '../../../theme/scale';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../../theme/theme.type';
import {useRoute, RouteProp, useNavigation} from '@react-navigation/native';
import useReconnectBank from '../hooks/useReconnectBank';
import {DrawerNavigation} from '../../../navigation';
import {
  ReconnectionHeader,
  ReconnectionSteps,
  ReconnectionTips,
  DataProtectionGuarantee,
  getReconnectionDetails,
  ReconnectionReason,
} from './ReconnectComponents';

type ReconnectBankScreenRouteParams = {
  itemId: string;
  institutionId: string;
  institutionName: string;
  reason?: ReconnectionReason;
};

const ReconnectBankScreen: React.FC = () => {
  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  const route =
    useRoute<RouteProp<{params: ReconnectBankScreenRouteParams}, 'params'>>();
  const navigation = useNavigation<DrawerNavigation>();
  const {initiateReconnection, isReconnecting, reconnectionState} =
    useReconnectBank();

  const {
    itemId,
    institutionId,
    institutionName,
    reason = 'expired_token',
  } = route.params || {};

  const details = getReconnectionDetails({
    reason,
    institutionName,
    colors: {
      orange: Colors.orange,
      primaryColor: Colors.primaryColor,
      textGrey: Colors.textGrey,
      green: Colors.green,
      lightRed: Colors.lightRed,
    },
  });

  const handleReconnect = async () => {
    const success = await initiateReconnection(itemId, institutionId);
    if (success) {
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
        <ReconnectionHeader
          icon={details.icon}
          iconColor={details.color}
          title={details.title}
          institutionName={institutionName}
        />

        {/* Description */}
        <View style={styles.sectionContainer}>
          <Text style={styles.descriptionText}>{details.description}</Text>
        </View>

        <ReconnectionSteps steps={details.steps} />
        <ReconnectionTips tips={details.tips} />

        {/* Attempt Information */}
        {reconnectionState.attemptCount > 0 && (
          <View style={styles.attemptContainer}>
            <Information size={16} color={Colors.primaryColor} />
            <Text style={styles.attemptText}>
              Attempt {reconnectionState.attemptCount} of 3
              {reconnectionState.maxAttemptsReached &&
                ' - Maximum attempts reached. Please contact support.'}
            </Text>
          </View>
        )}

        <DataProtectionGuarantee />

        {/* Action Buttons */}
        <View style={styles.buttonsContainer}>
          <Button
            label="Start Reconnection"
            withGradient={true}
            onPress={handleReconnect}
            disabled={isReconnecting || reconnectionState.maxAttemptsReached}
            style={styles.reconnectButton}
            icon={<Refresh size={20} color={Colors.white} />}
          />

          {reconnectionState.maxAttemptsReached && (
            <Button
              label="Contact Support"
              withGradient={false}
              onPress={handleContactSupport}
              style={styles.supportButton}
              icon={
                <MaterialCommunityIcons
                  name="help-circle"
                  size={20}
                  color={Colors.primaryColor}
                />
              }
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
      paddingHorizontal: scale(20),
      paddingBottom: verticalScale(40),
    },
    sectionContainer: {
      backgroundColor: Colors.backgroundColor2,
      borderRadius: scale(16),
      padding: scale(16),
      marginBottom: verticalScale(20),
    },
    descriptionText: {
      ...Fonts.sz14,
      ...Fonts.font400,
      color: Colors.white,
      lineHeight: scale(22),
    },
    attemptContainer: {
      ...Layout.row,
      ...Layout.alignItemsCenter,
      backgroundColor: 'rgba(136, 225, 250, 0.1)',
      borderRadius: scale(12),
      padding: scale(12),
      marginBottom: verticalScale(20),
      borderWidth: scale(1),
      borderColor: 'rgba(136, 225, 250, 0.2)',
    },
    attemptText: {
      ...Fonts.sz13,
      ...Fonts.font500,
      color: Colors.primaryColor,
      marginLeft: scale(8),
      flex: 1,
    },
    buttonsContainer: {
      marginTop: verticalScale(10),
    },
    reconnectButton: {
      marginBottom: verticalScale(12),
    },
    supportButton: {
      marginBottom: verticalScale(12),
      backgroundColor: Colors.backgroundColor2,
    },
    backButton: {
      backgroundColor: 'transparent',
    },
    backButtonText: {
      color: Colors.textGrey,
    },
  });

export default ReconnectBankScreen;
