import React from 'react';
import {
  Text,
  StyleSheet,
  TouchableOpacity,
  GestureResponderEvent,
  StyleProp,
  ViewStyle,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/AntDesign';
import {useTheme} from '../../hooks';
import {btnOpacity} from '../../theme/variables';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../theme/theme.type';

interface ButtonProps {
  icon?: string;
  label?: string;
  onPress?: (event: GestureResponderEvent) => void;
  containerStyle?: StyleProp<ViewStyle>;
  style?: StyleProp<ViewStyle>;
}

const Button: React.FC<ButtonProps> = props => {
  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  return (
    <TouchableOpacity
      activeOpacity={btnOpacity}
      style={[styles.button, props.containerStyle]}
      onPress={props.onPress}>
      <LinearGradient
        useAngle
        angle={90}
        colors={Colors.btnGradient}
        style={[styles.buttonGrad, props.style]}>
        {props.label ? (
          <Text style={styles.buttonText}>{props.label}</Text>
        ) : null}
        {props.icon ? (
          <Icon name={props.icon} size={25} color={Colors.white} />
        ) : null}
      </LinearGradient>
    </TouchableOpacity>
  );
};

const stylesFn = (
  Colors: ThemeColors,
  Fonts: ThemeFonts,
  Layout: ThemeLayout,
) =>
  StyleSheet.create({
    button: {},
    buttonGrad: {
      ...Layout.rowCenter,
      paddingVertical: 15,
      paddingHorizontal: 30,
      borderRadius: 20,
    },
    buttonText: {
      ...Fonts.font500,
      ...Fonts.defaultFontSize,
      color: Colors.white,
    },
  });

export default Button;
