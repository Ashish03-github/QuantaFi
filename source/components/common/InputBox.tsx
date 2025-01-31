import {
  View,
  Text,
  TextInput,
  TextInputProps,
  StyleSheet,
  StyleProp,
  TextStyle,
  ViewStyle,
} from 'react-native';
import React from 'react';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {useTheme} from '../../hooks';
import {EmailIcon} from '../../../assets/icons';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../theme/theme.type';

interface InputBoxProps extends TextInputProps {
  label: string;
  icon: string | JSX.Element;
  error?: boolean;
  style?: StyleProp<TextStyle>;
  containerStyle?: StyleProp<ViewStyle>;
}

const InputBox: React.FC<InputBoxProps> = props => {
  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );
  const primaryColor = props.error ? Colors.lightRed : Colors.primaryColor;
  const whiteColor = props.error ? Colors.lightRed : Colors.white;

  return (
    <View style={[styles.container, props.containerStyle]}>
      <View>
        <Text style={[styles.label, {color: primaryColor}]}>{props.label}</Text>
        <TextInput
          {...props}
          style={[styles.textInput, props.style, {color: whiteColor}]}
          placeholderTextColor={Colors.lightGrey}
        />
      </View>
      {typeof props.icon === 'string' ? (
        <Icon name={props.icon} size={25} color={primaryColor} />
      ) : (
        props.icon
      )}
    </View>
  );
};

const stylesFn = (
  Colors: ThemeColors,
  Fonts: ThemeFonts,
  Layout: ThemeLayout,
) =>
  StyleSheet.create({
    container: {
      ...Layout.row,
      ...Layout.alignItemsCenter,
      ...Layout.justifyContentBetween,

      width: Layout.screenWidth.width - 60,
      backgroundColor: Colors.textBoxBg1,
      paddingTop: 10,
      paddingHorizontal: 20,
      borderRadius: 20,
    },
    label: {
      ...Fonts.font600,
      ...Fonts.sz13,
    },
    textInput: {
      ...Fonts.font500,
      ...Fonts.mediumFontSize,
      marginTop: -5,
      paddingLeft: -10,
    },
  });

export default InputBox;
