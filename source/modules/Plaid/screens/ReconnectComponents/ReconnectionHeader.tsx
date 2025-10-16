import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {useTheme} from '../../../../hooks';
import {scale, verticalScale} from '../../../../theme/scale';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../../../theme/theme.type';

interface ReconnectionHeaderProps {
  icon: string;
  iconColor: string;
  title: string;
  institutionName: string;
}

const ReconnectionHeader: React.FC<ReconnectionHeaderProps> = ({
  icon,
  iconColor,
  title,
  institutionName,
}) => {
  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  return (
    <View style={styles.headerContainer}>
      <View style={[styles.iconBackground, {backgroundColor: `${iconColor}20`}]}>
        <MaterialCommunityIcons name={icon} size={64} color={iconColor} />
      </View>
      <Text style={styles.titleText}>{title}</Text>
      <Text style={styles.institutionName}>{institutionName}</Text>
    </View>
  );
};

const stylesFn = (
  Colors: ThemeColors,
  Fonts: ThemeFonts,
  Layout: ThemeLayout,
) =>
  StyleSheet.create({
    headerContainer: {
      ...Layout.alignItemsCenter,
      marginTop: verticalScale(20),
      marginBottom: verticalScale(30),
    },
    iconBackground: {
      width: scale(120),
      height: scale(120),
      borderRadius: scale(60),
      ...Layout.justifyContentCenter,
      ...Layout.alignItemsCenter,
      marginBottom: verticalScale(20),
    },
    titleText: {
      ...Fonts.sz24,
      ...Fonts.font700,
      color: Colors.white,
      textAlign: 'center',
      marginBottom: verticalScale(8),
    },
    institutionName: {
      ...Fonts.sz18,
      ...Fonts.font500,
      color: Colors.primaryColor,
      textAlign: 'center',
    },
  });

export default ReconnectionHeader;

