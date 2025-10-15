import React from 'react';
import {View, TouchableOpacity, Text, StyleSheet, ActivityIndicator} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import {useTheme} from '../../../../hooks';
import {scale, verticalScale} from '../../../../theme/scale';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../../../theme/theme.type';

interface BankCardActionsProps {
  requiresReconnection: boolean;
  isSyncing: boolean;
  isReconnecting: boolean;
  onSync: (e: any) => void;
  onReconnect: (e: any) => void;
}

const BankCardActions: React.FC<BankCardActionsProps> = ({
  requiresReconnection,
  isSyncing,
  isReconnecting,
  onSync,
  onReconnect,
}) => {
  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  if (requiresReconnection) {
    return (
      <TouchableOpacity
        style={styles.reconnectButton}
        onPress={onReconnect}
        activeOpacity={0.7}
        disabled={isReconnecting}>
        {isReconnecting ? (
          <ActivityIndicator size="small" color={Colors.white} />
        ) : (
          <>
            <Icon name="refresh-cw" size={16} color={Colors.white} />
            <Text style={styles.reconnectButtonText}>Reconnect</Text>
          </>
        )}
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      style={styles.syncIconButton}
      onPress={onSync}
      activeOpacity={0.7}
      disabled={isSyncing}>
      {isSyncing ? (
        <ActivityIndicator size="small" color={Colors.primaryColor} />
      ) : (
        <Icon name="refresh-cw" size={16} color={Colors.primaryColor} />
      )}
    </TouchableOpacity>
  );
};

const stylesFn = (
  Colors: ThemeColors,
  Fonts: ThemeFonts,
  Layout: ThemeLayout,
) =>
  StyleSheet.create({
    reconnectButton: {
      ...Layout.row,
      ...Layout.alignItemsCenter,
      ...Layout.justifyContentCenter,
      backgroundColor: Colors.lightRed,
      paddingHorizontal: scale(16),
      paddingVertical: verticalScale(8),
      borderRadius: scale(20),
      marginTop: verticalScale(12),
      gap: scale(6),
    },
    reconnectButtonText: {
      ...Fonts.sz13,
      ...Fonts.font600,
      color: Colors.white,
    },
    syncIconButton: {
      width: scale(28),
      height: scale(28),
      borderRadius: scale(14),
      backgroundColor: 'rgba(136, 225, 250, 0.1)',
      ...Layout.justifyContentCenter,
      ...Layout.alignItemsCenter,
      marginLeft: scale(8),
    },
  });

export default BankCardActions;

