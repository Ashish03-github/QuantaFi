import React from 'react';
import {View, Text, TouchableOpacity, Animated, StyleSheet} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import LinearGradient from 'react-native-linear-gradient';
import {useTheme} from '../../../../hooks';
import {scale, verticalScale} from '../../../../theme/scale';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../../../theme/theme.type';

interface MonthSelectionSheetProps {
  visible: boolean;
  onSelectMonths: (months: number) => void;
  onClose: () => void;
}

const MonthSelectionSheet: React.FC<MonthSelectionSheetProps> = ({
  visible,
  onSelectMonths,
  onClose,
}) => {
  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  if (!visible) return null;

  return (
    <View style={styles.monthSelectionOverlay} pointerEvents="auto">
      <TouchableOpacity
        style={styles.monthSelectionBackdrop}
        activeOpacity={1}
        onPress={onClose}
      />
      <Animated.View
        style={[
          styles.monthSelectionSheet,
          {
            transform: [{translateY: visible ? 0 : 500}],
          },
        ]}>
        <View style={styles.monthSheetHandle} />
        <Text style={styles.monthSheetTitle}>Select Import Duration</Text>
        <Text style={styles.monthSheetSubtitle}>
          Choose how many months of transaction history to import
        </Text>

        <TouchableOpacity
          style={styles.monthOptionCard}
          onPress={() => onSelectMonths(3)}
          activeOpacity={0.7}>
          <LinearGradient
            colors={['rgba(136, 225, 250, 0.15)', 'rgba(136, 225, 250, 0.05)']}
            style={styles.monthOptionGradient}>
            <View style={styles.monthOptionContent}>
              <View style={styles.monthOptionLeft}>
                <View style={styles.monthOptionIcon}>
                  <Icon name="calendar-month" size={24} color={Colors.primaryColor} />
                </View>
                <View>
                  <Text style={styles.monthOptionTitle}>3 Months</Text>
                  <Text style={styles.monthOptionSubtext}>Recent transactions</Text>
                </View>
              </View>
              <Icon name="chevron-right" size={24} color={Colors.primaryColor} />
            </View>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.monthOptionCard}
          onPress={() => onSelectMonths(6)}
          activeOpacity={0.7}>
          <LinearGradient
            colors={['rgba(78, 210, 139, 0.15)', 'rgba(78, 210, 139, 0.05)']}
            style={styles.monthOptionGradient}>
            <View style={styles.monthOptionContent}>
              <View style={styles.monthOptionLeft}>
                <View
                  style={[
                    styles.monthOptionIcon,
                    {backgroundColor: 'rgba(78, 210, 139, 0.2)'},
                  ]}>
                  <Icon name="calendar-range" size={24} color={Colors.green} />
                </View>
                <View>
                  <Text style={styles.monthOptionTitle}>6 Months</Text>
                  <Text style={styles.monthOptionSubtext}>Extended history</Text>
                </View>
              </View>
              <Icon name="chevron-right" size={24} color={Colors.green} />
            </View>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.monthCancelButton}
          onPress={onClose}
          activeOpacity={0.7}>
          <Text style={styles.monthCancelText}>Cancel</Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
};

const stylesFn = (
  Colors: ThemeColors,
  Fonts: ThemeFonts,
  Layout: ThemeLayout,
) =>
  StyleSheet.create({
    monthSelectionOverlay: {
      ...StyleSheet.absoluteFillObject,
      ...Layout.justifyContentEnd,
    },
    monthSelectionBackdrop: {
      ...StyleSheet.absoluteFillObject,
      backgroundColor: 'rgba(0, 0, 0, 0.7)',
    },
    monthSelectionSheet: {
      backgroundColor: Colors.backgroundColor,
      borderTopLeftRadius: scale(24),
      borderTopRightRadius: scale(24),
      paddingHorizontal: scale(20),
      paddingBottom: verticalScale(30),
      paddingTop: verticalScale(12),
    },
    monthSheetHandle: {
      width: scale(40),
      height: scale(4),
      backgroundColor: Colors.backgroundColor2,
      borderRadius: scale(2),
      alignSelf: 'center',
      marginBottom: verticalScale(20),
    },
    monthSheetTitle: {
      ...Fonts.sz20,
      ...Fonts.font700,
      color: Colors.white,
      textAlign: 'center',
      marginBottom: verticalScale(8),
    },
    monthSheetSubtitle: {
      ...Fonts.sz14,
      ...Fonts.font400,
      color: Colors.textGrey,
      textAlign: 'center',
      marginBottom: verticalScale(24),
      lineHeight: scale(20),
    },
    monthOptionCard: {
      marginBottom: verticalScale(12),
      borderRadius: scale(20),
      overflow: 'hidden',
    },
    monthOptionGradient: {
      padding: scale(20),
    },
    monthOptionContent: {
      ...Layout.row,
      ...Layout.alignItemsCenter,
      ...Layout.justifyContentBetween,
    },
    monthOptionLeft: {
      ...Layout.row,
      ...Layout.alignItemsCenter,
      flex: 1,
    },
    monthOptionIcon: {
      width: scale(60),
      height: scale(60),
      borderRadius: scale(30),
      backgroundColor: 'rgba(136, 225, 250, 0.2)',
      ...Layout.justifyContentCenter,
      ...Layout.alignItemsCenter,
      marginRight: scale(16),
      borderWidth: scale(2),
      borderColor: Colors.primaryColor,
    },
    monthOptionTitle: {
      ...Fonts.sz18,
      ...Fonts.font700,
      color: Colors.white,
      marginBottom: verticalScale(4),
    },
    monthOptionSubtext: {
      ...Fonts.sz13,
      ...Fonts.font400,
      color: Colors.textGrey,
    },
    monthCancelButton: {
      marginTop: verticalScale(8),
      paddingVertical: verticalScale(14),
      backgroundColor: Colors.backgroundColor2,
      borderRadius: scale(12),
      ...Layout.alignItemsCenter,
    },
    monthCancelText: {
      ...Fonts.sz15,
      ...Fonts.font600,
      color: Colors.textGrey,
    },
  });

export default MonthSelectionSheet;

