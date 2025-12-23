import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import React from 'react';
import {useTheme} from '../../../hooks';
import {PlaidLinkButtonProps} from '../types';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../../theme/theme.type';

const PlaidLinkButton: React.FC<PlaidLinkButtonProps> = ({
  onPress,
  disabled = false,
  loading = false,
  title = 'Connect Bank Account',
  style,
}) => {
  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );
  return (
    <TouchableOpacity
      style={[
        styles.button,
        {backgroundColor: disabled ? Colors.grey : Colors.primaryColor},
      ]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.7}>
      {loading && (
        <ActivityIndicator
          size="small"
          color={Colors.white}
          style={styles.loadingIndicator}
        />
      )}
      <Text style={[styles.buttonText, {marginLeft: loading ? 10 : 0}]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};

const stylesFn = (
  Colors: ThemeColors,
  Fonts: ThemeFonts,
  Layout: ThemeLayout,
) =>
  StyleSheet.create({
    button: {
      // backgroundColor: disabled ? Colors.grey : Colors.primaryColor,
      paddingVertical: 15,
      paddingHorizontal: 30,
      borderRadius: 8,
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'row',
      minHeight: 50,
    },
    buttonText: {
      color: Colors.white,
      ...Fonts.sz14,
      fontWeight: '600',
      // marginLeft: loading ? 10 : 0,
    },
    loadingIndicator: {
      marginRight: 10,
    },
  });

export default PlaidLinkButton;
