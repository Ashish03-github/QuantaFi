/**
 * ReconnectBanner Component
 * Alert banner for expired bank connections
 * Shows prominently at top of screen with reconnection action
 */

import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {useTheme} from '../../../hooks';
import {scale, verticalScale} from '../../../theme/scale';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../../theme/theme.type';
import {ReconnectBannerProps} from '../types';

const ReconnectBanner: React.FC<ReconnectBannerProps> = ({
  institutionName,
  reason,
  onReconnect,
  onDismiss,
  canDismiss = true,
}) => {
  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  const getReasonText = () => {
    switch (reason) {
      case 'expired_token':
        return 'Connection expired. Please reconnect to continue syncing.';
      case 'changed_credentials':
        return 'Bank credentials changed. Please reconnect with new credentials.';
      case 'bank_maintenance':
        return 'Bank is under maintenance. Please try reconnecting later.';
      case 'security_update':
        return 'Security update required. Please reconnect your account.';
      default:
        return 'Reconnection required to continue syncing transactions.';
    }
  };

  const getIconName = () => {
    switch (reason) {
      case 'expired_token':
        return 'clock-alert-outline';
      case 'changed_credentials':
        return 'lock-reset';
      case 'bank_maintenance':
        return 'wrench-clock';
      case 'security_update':
        return 'shield-alert';
      default:
        return 'alert-circle';
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <Icon name={getIconName()} size={24} color={Colors.white} />
      </View>

      <View style={styles.contentContainer}>
        <Text style={styles.titleText}>{institutionName} Needs Reconnection</Text>
        <Text style={styles.reasonText}>{getReasonText()}</Text>

        <TouchableOpacity style={styles.reconnectButton} onPress={onReconnect} activeOpacity={0.7}>
          <Icon name="refresh" size={18} color={Colors.white} />
          <Text style={styles.reconnectButtonText}>Reconnect Now</Text>
        </TouchableOpacity>
      </View>

      {canDismiss && (
        <TouchableOpacity
          style={styles.dismissButton}
          onPress={onDismiss}
          activeOpacity={0.7}>
          <Icon name="close" size={20} color={Colors.white} />
        </TouchableOpacity>
      )}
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
      ...Layout.row,
      backgroundColor: Colors.darkOrange,
      borderRadius: scale(16),
      padding: scale(16),
      marginHorizontal: scale(16),
      marginTop: verticalScale(12),
      borderLeftWidth: scale(4),
      borderLeftColor: Colors.lightRed,
    },
    iconContainer: {
      width: scale(40),
      height: scale(40),
      borderRadius: scale(20),
      backgroundColor: 'rgba(255, 255, 255, 0.2)',
      ...Layout.justifyContentCenter,
      ...Layout.alignItemsCenter,
      marginRight: scale(12),
    },
    contentContainer: {
      flex: 1,
    },
    titleText: {
      ...Fonts.sz16,
      ...Fonts.font600,
      color: Colors.white,
      marginBottom: verticalScale(4),
    },
    reasonText: {
      ...Fonts.sz13,
      ...Fonts.font400,
      color: Colors.white,
      opacity: 0.9,
      marginBottom: verticalScale(12),
      lineHeight: scale(18),
    },
    reconnectButton: {
      ...Layout.row,
      ...Layout.alignItemsCenter,
      backgroundColor: Colors.white,
      paddingVertical: verticalScale(8),
      paddingHorizontal: scale(16),
      borderRadius: scale(20),
      alignSelf: 'flex-start',
    },
    reconnectButtonText: {
      ...Fonts.sz14,
      ...Fonts.font600,
      color: Colors.darkOrange,
      marginLeft: scale(6),
    },
    dismissButton: {
      width: scale(32),
      height: scale(32),
      borderRadius: scale(16),
      ...Layout.justifyContentCenter,
      ...Layout.alignItemsCenter,
      backgroundColor: 'rgba(255, 255, 255, 0.2)',
      marginLeft: scale(8),
    },
  });

export default ReconnectBanner;

