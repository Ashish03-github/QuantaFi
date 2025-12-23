/**
 * Enhanced ConnectionStatus Component
 * Features: In-progress state, manual sync trigger, completion time
 */

import {View, Text, StyleSheet, TouchableOpacity, ActivityIndicator} from 'react-native';
import React, {useState, useEffect} from 'react';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {useTheme} from '../../../hooks';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../../theme/theme.type';
import {SyncStatus} from '../types';
import {scale, verticalScale} from '../../../theme/scale';

interface ConnectionStatusProps {
  isConnected: boolean;
  lastSyncTime?: string;
  onRefresh?: () => void;
  syncStatus?: SyncStatus;
  isSyncing?: boolean;
  syncDuration?: number;
  error?: string;
}

const ConnectionStatus: React.FC<ConnectionStatusProps> = ({
  isConnected,
  lastSyncTime,
  onRefresh,
  syncStatus = 'idle',
  isSyncing = false,
  syncDuration,
  error,
}) => {
  const {Colors, Fonts, Layout} = useTheme();

  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  const formatLastSync = (dateString?: string) => {
    if (!dateString) {return 'Never synced';}

    const date = new Date(dateString);
    const now = new Date();
    const diffInMinutes = Math.floor(
      (now.getTime() - date.getTime()) / (1000 * 60),
    );

    if (diffInMinutes < 1) {return 'Just now';}
    if (diffInMinutes < 60) {return `${diffInMinutes}m ago`;}
    if (diffInMinutes < 1440) {return `${Math.floor(diffInMinutes / 60)}h ago`;}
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
    if (isSyncing || syncStatus === 'syncing') {
      return {
        icon: <ActivityIndicator size="small" color={Colors.primaryColor} />,
        color: Colors.primaryColor,
        label: 'Syncing...',
        showRefresh: false,
      };
    }

    if (syncStatus === 'error' || !isConnected) {
      return {
        icon: <Icon name="alert-circle" size={20} color={Colors.lightRed} />,
        color: Colors.lightRed,
        label: error || 'Sync Failed',
        showRefresh: true,
      };
    }

    if (syncStatus === 'success') {
      return {
        icon: <Icon name="check-circle" size={20} color={Colors.green} />,
        color: Colors.green,
        label: 'Synced',
        showRefresh: true,
      };
    }

    return {
      icon: <Icon name="sync" size={20} color={Colors.textGrey} />,
      color: Colors.textGrey,
      label: isConnected ? 'Connected' : 'Disconnected',
      showRefresh: true,
    };
  };

  const statusDisplay = getStatusDisplay();

  return (
    <View style={styles.container}>
      <View style={styles.statusContainer}>
        <View style={[styles.statusDot, {backgroundColor: statusDisplay.color}]}>
          {statusDisplay.icon}
        </View>
        <View style={styles.statusTextContainer}>
          <Text style={[styles.statusText, {color: statusDisplay.color}]}>
            {statusDisplay.label}
          </Text>
          <Text style={styles.syncText}>
            Last sync: {formatLastSync(lastSyncTime)}
          </Text>
          {syncStatus === 'success' && syncDuration && (
            <Text style={styles.durationText}>
              Completed in {formatDuration(syncDuration)}
            </Text>
          )}
        </View>
      </View>

      {onRefresh && statusDisplay.showRefresh && !isSyncing && (
        <TouchableOpacity
          style={[styles.refreshButton, {backgroundColor: statusDisplay.color}]}
          onPress={onRefresh}
          activeOpacity={0.7}>
          <Icon name="refresh" size={18} color={Colors.white} />
          <Text style={styles.refreshButtonText}>Sync</Text>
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
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: 16,
      paddingVertical: 12,
      backgroundColor: Colors.white,
      borderBottomWidth: 1,
      borderBottomColor: Colors.grey,
    },
    statusContainer: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    statusDot: {
      width: 8,
      height: 8,
      borderRadius: 4,
      marginRight: 8,
    },
    statusTextContainer: {
      marginLeft: 8,
    },
    statusText: {
      ...Fonts.sz12,
      color: Colors.white,
      fontWeight: '500',
    },
    syncText: {
      ...Fonts.sz12,
      color: Colors.grey,
    },
    durationText: {
      ...Fonts.sz12,
      color: Colors.textGrey,
      marginTop: 2,
    },
    refreshButton: {
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 6,
      backgroundColor: Colors.primaryColor,
    },
    refreshButtonText: {
      ...Fonts.sz12,
      color: Colors.white,
      fontWeight: '500',
    },
  });

export default ConnectionStatus;
