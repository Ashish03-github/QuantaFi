import {
  View,
  Text,
  TextInput,
  TextInputProps,
  StyleSheet,
  StyleProp,
  TextStyle,
  ViewStyle,
  TouchableOpacity,
} from 'react-native';
import React from 'react';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {useTheme} from '../../hooks';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../theme/theme.type';
import Dollar from '../../../assets/icons/Dollar';
import {scale} from '../../theme/scale';
import Info from '../../../assets/icons/Info';
import { isPlatformIos } from '../../utils/helper';
import { SCREEN_HEIGHT } from '../../theme/layout';
import AppText from './AppText';

interface InputBoxProps extends TextInputProps {
  label: string;
  isInfoIconVisible?: boolean;
  icon?: string | JSX.Element;
  error?: string;
  style?: StyleProp<TextStyle>;
  containerStyle?: StyleProp<ViewStyle>;
  subContainerStyle?: StyleProp<ViewStyle>;
  showCurrencyIcon?: boolean;
  showPercentageIcon?: boolean;
  labelStyle?: StyleProp<TextStyle>;
}

const InputBox: React.FC<InputBoxProps> = ({editable = true, ...props}) => {
  const [showPassword, setShowPassword] = React.useState<boolean | undefined>(
    props.secureTextEntry,
  );
  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout, props.showPercentageIcon),
    [Colors, Fonts, Layout, props.showPercentageIcon],
  );
  const primaryColor = props.error ? Colors.lightRed : Colors.primaryColor;
  const whiteColor = props.error ? Colors.lightRed : Colors.white;

  return (
    <View style={[props.containerStyle]}>
      <View style={[styles.container, props.subContainerStyle]}>
        <View
          style={{
            width: editable
              ? props.secureTextEntry
                ? '80%'
                : '90%'
              : props.secureTextEntry
              ? '70%'
              : '80%',
          }}>
          {!props.isInfoIconVisible ? (
            <AppText
              style={[styles.label, {color: primaryColor}, props.labelStyle]}>
              {props.label}
            </AppText>
          ) : (
            <AppText
              style={[styles.label, {color: primaryColor}, props.labelStyle]}>
              {props.label} <Info />
            </AppText>
          )}
          <View style={{flexDirection: 'row'}}>
            {props.showCurrencyIcon && (
              <AppText allowFontScaling={false} style={styles.dollarTextStyle}>$</AppText>
            )}
            <TextInput
              {...props}
              testID={props.testID}
              editable={editable}
              autoCapitalize='none'
              allowFontScaling={false}
              secureTextEntry={showPassword}
              style={[styles.textInput, props.style, {color: whiteColor}]}
              placeholderTextColor={Colors.lightGrey}
            />
            {props.showPercentageIcon &&
              props.value &&
              props.value.length > 0 && (
                <AppText style={styles.percentageIcon}>%</AppText>
              )}
          </View>
        </View>
        <View style={[Layout.row, Layout.alignItemsCenter]}>
          {!editable ? (
            <Ionicons
              name="lock-closed"
              size={15}
              color={Colors.lightGrey}
              style={{marginRight: 5}}
            />
          ) : null}
          {props.secureTextEntry ? (
            <TouchableOpacity
              onPress={() => setShowPassword(prevVal => !prevVal)}>
              {showPassword ? (
                <Ionicons
                  name="eye-outline"
                  size={25}
                  color={Colors.lightGrey}
                  style={{marginRight: 5}}
                />
              ) : (
                <Ionicons
                  name="eye-off-outline"
                  size={25}
                  color={Colors.lightGrey}
                  style={{marginRight: 5}}
                />
              )}
            </TouchableOpacity>
          ) : null}
          {props.icon ? (
            typeof props.icon === 'string' ? (
              <Icon name={props.icon} size={25} color={primaryColor} />
            ) : (
              props.icon
            )
          ) : null}
        </View>
      </View>
      {props.error ? (
        <AppText style={[styles.errorText]}>{props.error}</AppText>
      ) : null}
    </View>
  );
};

const stylesFn = (
  Colors: ThemeColors,
  Fonts: ThemeFonts,
  Layout: ThemeLayout,
  showPercentageIcon?: boolean,
) =>
  StyleSheet.create({
    container: {
      ...Layout.row,
      ...Layout.alignItemsCenter,
      ...Layout.justifyContentBetween,

      width: Layout.screenWidth.width - 60,
      backgroundColor: Colors.textBoxBg1,
      //backgroundColor:"red",
      paddingTop: 10,
      paddingHorizontal: 20,
      paddingBottom: isPlatformIos() ? 12 : 0,
      borderRadius: 20,
    },
    dollarTextStyle: {
      ...Fonts.mediumFontSize,
      color: Colors.grey,
      ...Fonts.font800,
      marginTop: isPlatformIos()? scale(1) : scale(5),
      marginRight: scale(5),
    },
    percentageIcon: {
      ...Fonts.mediumFontSize,
      color: Colors.white,
      ...Fonts.font500,
      marginTop: scale(5),
      marginRight: scale(5),
    },
    label: {
      ...Fonts.font600,
      ...Fonts.sz13,
      marginBottom: isPlatformIos () ? 8 : 0
    },
    textInput: {
      ...Fonts.font500,
      ...Fonts.mediumFontSize,
      marginTop: isPlatformIos() ? 0 : -5,
      paddingLeft: -10,
      width: showPercentageIcon ? 'auto' : '100%',
    },
    errorText: {
      ...Fonts.font500,
      ...Fonts.defaultFontSize,
      color: Colors.lightRed,
      marginTop: 10,
      marginHorizontal: 20,
    },
  });

export default InputBox;
