import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {useTheme} from '../../../../hooks';
import {scale, verticalScale} from '../../../../theme/scale';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../../../theme/theme.type';

interface ReconnectionBannerProps {
  institutionName: string;
  onReconnect: () => void;
  onDismiss: () => void;
}

const ReconnectionBanner: React.FC<ReconnectionBannerProps> = ({
  institutionName,
  onReconnect,
  onDismiss,
}) => {
  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  return (
    <View style={styles.compactReconnectBanner}>
      <View style={styles.reconnectBannerContent}>
        <View style={styles.reconnectIconContainer}>
          <Icon name="alert-circle" size={20} color={Colors.lightRed} />
        </View>
        <View style={styles.reconnectTextContent}>
          <Text style={styles.reconnectBannerTitle}>Connection Lost</Text>
          <Text style={styles.reconnectBannerMessage}>
            Reconnect {institutionName} to sync
          </Text>
        </View>
        <TouchableOpacity
          style={styles.reconnectBannerButton}
          onPress={onReconnect}
          activeOpacity={0.7}>
          <Text style={styles.reconnectBannerButtonText}>Reconnect</Text>
        </TouchableOpacity>
      </View>
      <TouchableOpacity style={styles.reconnectDismissButton} onPress={onDismiss}>
        <Icon name="close" size={18} color={Colors.textGrey} />
      </TouchableOpacity>
    </View>
  );
};

const stylesFn = (
  Colors: ThemeColors,
  Fonts: ThemeFonts,
  Layout: ThemeLayout,
) =>
  StyleSheet.create({
    compactReconnectBanner: {
      marginHorizontal: scale(16),
      marginTop: verticalScale(12),
      backgroundColor: Colors.backgroundColor2,
      borderRadius: scale(12),
      borderLeftWidth: scale(3),
      borderLeftColor: Colors.lightRed,
      padding: scale(12),
      ...Layout.row,
      ...Layout.alignItemsCenter,
      ...Layout.justifyContentBetween,
    },
    reconnectBannerContent: {
      ...Layout.row,
      ...Layout.alignItemsCenter,
      flex: 1,
    },
    reconnectIconContainer: {
      width: scale(32),
      height: scale(32),
      borderRadius: scale(16),
      backgroundColor: 'rgba(255, 170, 155, 0.15)',
      ...Layout.justifyContentCenter,
      ...Layout.alignItemsCenter,
      marginRight: scale(10),
    },
    reconnectTextContent: {
      flex: 1,
      marginRight: scale(10),
    },
    reconnectBannerTitle: {
      ...Fonts.sz14,
      ...Fonts.font600,
      color: Colors.white,
    },
    reconnectBannerMessage: {
      ...Fonts.sz12,
      ...Fonts.font400,
      color: Colors.textGrey,
      marginTop: verticalScale(2),
    },
    reconnectBannerButton: {
      backgroundColor: Colors.lightRed,
      paddingHorizontal: scale(14),
      paddingVertical: verticalScale(6),
      borderRadius: scale(8),
    },
    reconnectBannerButtonText: {
      ...Fonts.sz13,
      ...Fonts.font600,
      color: Colors.white,
    },
    reconnectDismissButton: {
      padding: scale(4),
      marginLeft: scale(8),
    },
  });

export default ReconnectionBanner;

