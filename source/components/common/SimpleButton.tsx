import {
  Text,
  StyleProp,
  ViewStyle,
  StyleSheet,
  TouchableOpacity,
  GestureResponderEvent,
  TextStyle,
} from 'react-native';
import React from 'react';
import {useTheme} from '../../hooks';
import {ThemeColors, ThemeFonts} from '../../theme/theme.type';
import {btnOpacity} from '../../theme/variables';

interface SimpleButtonProps {
  label: string;
  disabled?: boolean;
  onPress?: (event: GestureResponderEvent) => void;
  style?: StyleProp<ViewStyle>;
  labelStyle?: StyleProp<TextStyle>;
}

const SimpleButton: React.FC<SimpleButtonProps> = props => {
  const {Colors, Fonts} = useTheme();
  const styles = React.useMemo(() => stylesFn(Colors, Fonts), [Colors, Fonts]);

  return (
    <TouchableOpacity
      activeOpacity={btnOpacity}
      onPress={props.onPress}
      disabled={props.disabled}
      style={props.style}>
      <Text style={[styles.label, props.labelStyle]}>{props.label}</Text>
    </TouchableOpacity>
  );
};

const stylesFn = (Colors: ThemeColors, Fonts: ThemeFonts) =>
  StyleSheet.create({
    container: {},
    label: {
      ...Fonts.font500,
      ...Fonts.defaultFontSize,
      color: Colors.white,
    },
  });

export default SimpleButton;
