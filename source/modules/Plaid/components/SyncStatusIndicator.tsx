/**
 * SyncStatusIndicator Component
 * Visual indicator for sync status with green/yellow/red states
 * Shows spinner during sync, checkmark on success, error icon on failure
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {useTheme} from '../../../hooks';
import {scale, verticalScale} from '../../../theme/scale';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../../theme/theme.type';
import {SyncStatusIndicatorProps} from '../types';
import {Refresh, RefreshCw} from '../assets';

const SyncStatusIndicator: React.FC<SyncStatusIndicatorProps> = ({
  status,
  lastSyncTime,
  syncDuration,
  onSync,
  isLoading = false,
  error,
  size = 'medium',
}) => {
  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout, size),
    [Colors, Fonts, Layout, size],
  );

  const formatLastSync = (dateString?: string): string => {
    if (!dateString) return 'Never synced';

    const date = new Date(dateString);
    const now = new Date();
    const diffInMinutes = Math.floor(
      (now.getTime() - date.getTime()) / (1000 * 60),
    );

    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  const formatDuration = (ms?: number): string => {
    if (!ms) return '';
    const seconds = Math.floor(ms / 1000);
    if (seconds < 60) return `${seconds}s`;
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}m ${remainingSeconds}s`;
  };

  const getStatusDisplay = () => {
    switch (status) {
      case 'syncing':
        return {
          icon: (
            <ActivityIndicator
              size={size === 'small' ? 'small' : 'large'}
              color={Colors.primaryColor}
            />
          ),
          color: Colors.primaryColor,
          bgColor: 'rgba(136, 225, 250, 0.1)',
          label: isLoading ? 'Syncing...' : 'In Progress',
          showTime: false,
        };

      case 'success':
        return {
          icon: (
            <Icon
              name="check-circle"
              size={size === 'small' ? 16 : size === 'medium' ? 20 : 24}
              color={Colors.green}
            />
          ),
          color: Colors.green,
          bgColor: 'rgba(78, 210, 139, 0.1)',
          label: 'Synced',
          showTime: true,
        };

      case 'error':
        return {
          icon: (
            <Icon
              name="alert-circle"
              size={size === 'small' ? 16 : size === 'medium' ? 20 : 24}
              color={Colors.lightRed}
            />
          ),
          color: Colors.lightRed,
          bgColor: 'rgba(255, 170, 155, 0.1)',
          label: error || 'Sync Failed',
          showTime: false,
        };

      case 'pending':
        return {
          icon: (
            <Icon
              name="clock-outline"
              size={size === 'small' ? 16 : size === 'medium' ? 20 : 24}
              color={Colors.orange}
            />
          ),
          color: Colors.orange,
          bgColor: 'rgba(255, 123, 1, 0.1)',
          label: 'Pending',
          showTime: false,
        };

      default: // idle
        return {
          icon: (
            <Icon
              name="sync"
              size={size === 'small' ? 16 : size === 'medium' ? 20 : 24}
              color={Colors.textGrey}
            />
          ),
          color: Colors.textGrey,
          bgColor: Colors.backgroundColor2,
          label: 'Not Synced',
          showTime: false,
        };
    }
  };

  const statusDisplay = getStatusDisplay();

  if (size === 'small') {
    return (
      <View
        style={[
          styles.containerSmall,
          {backgroundColor: statusDisplay.bgColor},
        ]}>
        {statusDisplay.icon}
        <Text
          style={[styles.labelSmall, {color: statusDisplay.color}]}
          numberOfLines={1}>
          {statusDisplay.label}
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, {backgroundColor: statusDisplay.bgColor}]}>
      <View style={styles.iconContainer}>{statusDisplay.icon}</View>

      <View style={styles.contentContainer}>
        <Text style={[styles.label, {color: statusDisplay.color}]}>
          {statusDisplay.label}
        </Text>

        {statusDisplay.showTime && lastSyncTime && (
          <Text style={styles.timeText}>{formatLastSync(lastSyncTime)}</Text>
        )}

        {status === 'success' && syncDuration && (
          <Text style={styles.durationText}>
            Completed in {formatDuration(syncDuration)}
          </Text>
        )}
      </View>

      {onSync && status !== 'syncing' && (
        <TouchableOpacity
          style={styles.syncButton}
          onPress={onSync}
          activeOpacity={0.7}
          disabled={isLoading}>
          <RefreshCw size={20} color={Colors.primaryColor} />
        </TouchableOpacity>
      )}
    </View>
  );
};

const stylesFn = (
  Colors: ThemeColors,
  Fonts: ThemeFonts,
  Layout: ThemeLayout,
  size: 'small' | 'medium' | 'large',
) => {
  const isSmall = size === 'small';
  const isMedium = size === 'medium';

  return StyleSheet.create({
    container: {
      ...Layout.row,
      ...Layout.alignItemsCenter,
      paddingVertical: verticalScale(isSmall ? 6 : isMedium ? 10 : 14),
      paddingHorizontal: scale(isSmall ? 10 : isMedium ? 14 : 16),
      borderRadius: scale(isSmall ? 16 : isMedium ? 20 : 24),
    },
    containerSmall: {
      ...Layout.row,
      ...Layout.alignItemsCenter,
      paddingVertical: verticalScale(4),
      paddingHorizontal: scale(8),
      borderRadius: scale(12),
    },
    iconContainer: {
      marginRight: scale(10),
    },
    contentContainer: {
      flex: 1,
    },
    label: {
      ...Fonts.sz14,
      ...Fonts.font600,
      marginBottom: verticalScale(2),
    },
    labelSmall: {
      ...Fonts.sz12,
      ...Fonts.font500,
      marginLeft: scale(6),
    },
    timeText: {
      ...Fonts.sz12,
      ...Fonts.font400,
      color: Colors.textGrey,
    },
    durationText: {
      ...Fonts.sz11,
      ...Fonts.font400,
      color: Colors.lightGrey,
      marginTop: verticalScale(2),
    },
    syncButton: {
      width: scale(36),
      height: scale(36),
      borderRadius: scale(18),
      backgroundColor: 'rgba(136, 225, 250, 0.1)',
      ...Layout.justifyContentCenter,
      ...Layout.alignItemsCenter,
      marginLeft: scale(8),
    },
  });
};

export default SyncStatusIndicator;
