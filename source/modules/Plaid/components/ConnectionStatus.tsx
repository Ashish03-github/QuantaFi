import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import React from 'react';
import {useTheme} from '../../../hooks';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../../theme/theme.type';

const ConnectionStatus: React.FC<{
  isConnected: boolean;
  lastSyncTime?: string;
  onRefresh?: () => void;
}> = ({isConnected, lastSyncTime, onRefresh}) => {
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

  return (
    <View style={styles.container}>
      <View style={styles.statusContainer}>
        <View
          style={[
            styles.statusDot,
            {backgroundColor: isConnected ? Colors.green : Colors.red},
          ]}
        />
        <View>
          <Text style={styles.statusText}>
            {isConnected ? 'Connected' : 'Disconnected'}
          </Text>
          <Text style={styles.syncText}>
            Last sync: {formatLastSync(lastSyncTime)}
          </Text>
        </View>
      </View>

      {onRefresh && (
        <TouchableOpacity style={styles.refreshButton} onPress={onRefresh}>
          <Text style={styles.refreshButtonText}>Refresh</Text>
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
    statusText: {
      ...Fonts.sz12,
      color: Colors.white,
      fontWeight: '500',
    },
    syncText: {
      ...Fonts.sz12,
      color: Colors.grey,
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
