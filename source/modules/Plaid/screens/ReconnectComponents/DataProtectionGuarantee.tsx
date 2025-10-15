import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {useTheme} from '../../../../hooks';
import {scale, verticalScale} from '../../../../theme/scale';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../../../theme/theme.type';

const DataProtectionGuarantee: React.FC = () => {
  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  return (
    <View style={styles.guaranteeContainer}>
      <Icon name="shield-check" size={20} color={Colors.green} />
      <View style={styles.guaranteeTextContainer}>
        <Text style={styles.guaranteeTitle}>Data Protection Guarantee</Text>
        <Text style={styles.guaranteeText}>
          All your historical transactions and account data will be preserved
          during reconnection. No information will be lost.
        </Text>
      </View>
    </View>
  );
};

const stylesFn = (
  Colors: ThemeColors,
  Fonts: ThemeFonts,
  Layout: ThemeLayout,
) =>
  StyleSheet.create({
    guaranteeContainer: {
      ...Layout.row,
      backgroundColor: 'rgba(78, 210, 139, 0.1)',
      borderRadius: scale(12),
      padding: scale(16),
      marginBottom: verticalScale(30),
      borderWidth: scale(1),
      borderColor: 'rgba(78, 210, 139, 0.3)',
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
      color: Colors.textGrey,
      lineHeight: scale(18),
    },
  });

export default DataProtectionGuarantee;

