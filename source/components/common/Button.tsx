import React from 'react';
import {
  Text,
  StyleSheet,
  TouchableOpacity,
  GestureResponderEvent,
  StyleProp,
  ViewStyle,
  View,
  TextStyle,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/AntDesign';
import {useTheme} from '../../hooks';
import {btnOpacity} from '../../theme/variables';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../theme/theme.type';
import { scale } from '../../theme/scale';
import { isPlatformIos } from '../../utils/helper';

export interface ButtonProps {
  testID?:string;
  icon?: string | JSX.Element;
  iconSize?: number;
  iconColor?: string;
  label?: string;
  withGradient?: boolean;
  disabled?: boolean;
  onPress?: (event: GestureResponderEvent) => void;
  containerStyle?: StyleProp<ViewStyle>;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
}

const Button: React.FC<ButtonProps> = ({withGradient = true, ...props}) => {
  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  return (
    <TouchableOpacity
      testID={props.testID}
      activeOpacity={btnOpacity}
      disabled={props.disabled}
      style={[styles.button, props.containerStyle]}
      onPress={props.onPress}>
      {withGradient ? (
        <LinearGradient
          useAngle
          angle={90}
          colors={
            props.disabled ? [Colors.grey, Colors.grey] : Colors.btnGradient
          }
          //style={[styles.buttonGrad, props.style]}
          style={[isPlatformIos() ? styles.buttonStyleForIos : styles.buttonGrad, props.style]}
          >
          {props.label ? (
            <Text style={[styles.buttonText, props.textStyle]}>
              {props.label}
            </Text>
          ) : null}
          {props.icon ? (
            typeof props.icon === 'string' ? (
              <Icon
                name={props.icon}
                size={props.iconSize ? props.iconSize : 25}
                color={props.iconColor ? props.iconColor : Colors.white}
              />
            ) : (
              props.icon
            )
          ) : null}
        </LinearGradient>
      ) : (
        <View
          style={[
            styles.buttonGrad,
            {
              backgroundColor: props.disabled
                ? Colors.grey
                : Colors.backgroundColor2,
            },
            props.style,
          ]}>
          {props.label ? (
            <Text style={[styles.buttonText, props.textStyle]}>
              {props.label}
            </Text>
          ) : null}
          {props.icon ? (
            typeof props.icon === 'string' ? (
              <Icon
                name={props.icon}
                size={props.iconSize ? props.iconSize : 25}
                color={props.iconColor ? props.iconColor : Colors.white}
              />
            ) : (
              props.icon
            )
          ) : null}
        </View>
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
    button: {},
    buttonStyleForIos:{
      ...Layout.rowCenter,
      width:scale(71),
      height:scale(51),
      borderRadius:scale(20),
      paddingHorizontal:0,
      paddingVertical:0,
  },
    buttonGrad: {
      ...Layout.rowCenter,
      paddingVertical: 15,
      paddingHorizontal: 30,
      borderRadius: 20,
      //width:scale(72),
      //height:scale(51),
      //borderRadius:scale(20)
    },
    buttonText: {
      ...Fonts.font500,
      ...Fonts.defaultFontSize,
      color: Colors.white,
    },
  });

export default Button;
