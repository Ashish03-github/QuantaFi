import React from 'react';
import {View, StyleSheet} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {useTheme} from '../../../../hooks';
import {scale, verticalScale} from '../../../../theme/scale';
import {ThemeLayout} from '../../../../theme/theme.type';

interface ErrorIconDisplayProps {
  iconName: string;
  iconColor: string;
  backgroundColor: string;
}

const ErrorIconDisplay: React.FC<ErrorIconDisplayProps> = ({
  iconName,
  iconColor,
  backgroundColor,
}) => {
  const {Layout} = useTheme();
  const styles = React.useMemo(() => stylesFn(Layout), [Layout]);

  return (
    <View style={styles.statusIconContainer}>
      <View style={[styles.statusIconBackground, {backgroundColor}]}>
        <MaterialCommunityIcons name={iconName} size={80} color={iconColor} />
      </View>
    </View>
  );
};

const stylesFn = (Layout: ThemeLayout) =>
  StyleSheet.create({
    statusIconContainer: {
      ...Layout.alignItemsCenter,
      ...Layout.justifyContentCenter,
      marginTop: verticalScale(30),
      marginBottom: verticalScale(20),
    },
    statusIconBackground: {
      width: scale(150),
      height: scale(150),
      borderRadius: scale(100),
      ...Layout.justifyContentCenter,
      ...Layout.alignItemsCenter,
    },
  });

export default ErrorIconDisplay;


