import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {LightbulbOnOutline, CheckCircle} from '../../assets';
import {useTheme} from '../../../../hooks';
import {scale, verticalScale} from '../../../../theme/scale';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../../../theme/theme.type';

interface ReconnectionTipsProps {
  tips: string[];
}

const ReconnectionTips: React.FC<ReconnectionTipsProps> = ({tips}) => {
  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  return (
    <View style={styles.sectionContainer}>
      <View style={styles.sectionHeader}>
        <LightbulbOnOutline size={20} color={Colors.orange} />
        <Text style={styles.sectionTitle}>Helpful Tips</Text>
      </View>

      {tips.map((tip, index) => (
        <View key={index} style={styles.tipItem}>
          <CheckCircle size={16} color={Colors.green} />
          <Text style={styles.tipText}>{tip}</Text>
        </View>
      ))}
    </View>
  );
};

const stylesFn = (
  Colors: ThemeColors,
  Fonts: ThemeFonts,
  Layout: ThemeLayout,
) =>
  StyleSheet.create({
    sectionContainer: {
      backgroundColor: Colors.backgroundColor2,
      borderRadius: scale(16),
      padding: scale(16),
      marginBottom: verticalScale(20),
    },
    sectionHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: verticalScale(16),
    },
    sectionTitle: {
      ...Fonts.sz16,
      ...Fonts.font600,
      color: Colors.white,
      marginLeft: scale(8),
    },
    tipItem: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      marginBottom: verticalScale(10),
    },
    tipText: {
      ...Fonts.sz14,
      ...Fonts.font400,
      color: Colors.textGrey,
      marginLeft: scale(8),
      flex: 1,
      lineHeight: scale(20),
    },
  });

export default ReconnectionTips;

