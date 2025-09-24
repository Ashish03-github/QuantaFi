import {
  Text,
  StyleProp,
  ViewStyle,
  StyleSheet,
  TouchableOpacity,
  GestureResponderEvent,
  TextStyle,
  ActivityIndicator,
  View,
} from 'react-native';
import React from 'react';
import {useTheme} from '../../hooks';
import {ThemeColors, ThemeFonts} from '../../theme/theme.type';
import {btnOpacity} from '../../theme/variables';

interface SimpleButtonProps {
  testID?:string;
  label: string;
  disabled?: boolean;
  loading?: boolean;
  loadingText?: string;
  onPress?: (event: GestureResponderEvent) => void;
  style?: StyleProp<ViewStyle>;
  labelStyle?: StyleProp<TextStyle>;
}

const SimpleButton: React.FC<SimpleButtonProps> = props => {
  const {Colors, Layout, Fonts} = useTheme();
  const styles = React.useMemo(() => stylesFn(Colors, Fonts), [Colors, Fonts]);

  return (
    <TouchableOpacity
      testID={props.testID}
      activeOpacity={btnOpacity}
      onPress={props.onPress}
      disabled={props.disabled}
      style={props.style}>
      {!props.loading ? (
        <Text style={[styles.label, props.labelStyle]}>{props.label}</Text>
      ) : (
        <View style={[Layout.row, Layout.alignItemsCenter]}>
          <ActivityIndicator size={20} color={Colors.lightGrey} />
          <Text style={[styles.label2, props.labelStyle, {marginLeft: 10}]}>
            {props.loadingText ? props.loadingText : 'Please wait...'}
          </Text>
        </View>
      )}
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
    label2: {
      ...Fonts.font500,
      ...Fonts.defaultFontSize,
      color: Colors.lightGrey,
    },
  });

export default SimpleButton;
