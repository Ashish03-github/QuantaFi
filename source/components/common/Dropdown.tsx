import React from 'react';
import type {PropsWithChildren} from 'react';
import {StyleProp, StyleSheet, Text, TextProps, TextStyle, View, ViewStyle} from 'react-native';
import {Dropdown} from 'react-native-element-dropdown';
import {useTheme} from '../../hooks';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../theme/theme.type';
import {SCREEN_WIDTH} from '../../theme/layout';

type DropdownProps = PropsWithChildren<{
  data: any[];
  value: string;
  error?: string;
  placeholder: string;
  onFocus?: () => void;
  onBlur?: () => void;
  onChange: (item: any) => void;
  style?: StyleProp<ViewStyle>;
  containerStyle?: StyleProp<ViewStyle>;
  dropdownPosition?: 'auto' | 'bottom' | 'top';
  renderLeftIcon?: (visible?: boolean) => React.ReactElement | null;
  placeholderTextStyle?:StyleProp<TextStyle>
  selectedTextStyle?:StyleProp<TextStyle>
  renderRightIcon?: (visible?: boolean) => React.ReactElement | null;
  showSecondDropdowIcon?:boolean
}>;

const DropdownComponent: React.FC<DropdownProps> = props => {
  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout, props.error),
    [Colors, Fonts, Layout, props.error],
  );

  return (
    <View style={[styles.dropdownContainer, props.containerStyle]}>
      <View style={[styles.container, props.style]}>
        <Dropdown
          // style={[styles.dropdown, isFocus && {borderColor: 'blue'}]}
          style={[styles.dropdown]}
          containerStyle={[styles.dropdownStyle,{width:100}]}
          dropdownPosition={props.dropdownPosition}
          placeholderStyle={[styles.placeholderStyle,props.placeholderTextStyle]}
          selectedTextStyle={[styles.selectedTextStyle,props.selectedTextStyle]}
          itemTextStyle={[styles.selectedTextStyle2,{fontSize:12}]}
          activeColor={Colors.backgroundColor}
          inputSearchStyle={styles.inputSearchStyle}
          showsVerticalScrollIndicator={false}
          iconStyle={styles.iconStyle}
          data={props.data}
          search={false}
          searchPlaceholder="Search..."
          maxHeight={300}
          labelField="label"
          valueField="value"
          placeholder={props.placeholder}
          value={props.value}
          onFocus={props.onFocus}
          onBlur={props.onBlur}
          onChange={props.onChange}
          renderLeftIcon={props.renderLeftIcon}
          renderRightIcon={props.renderRightIcon}
        />
      </View>
      {props.error && <Text style={styles.errorText}>{props.error}</Text>}
    </View>
  );
};

const stylesFn = (
  Colors: ThemeColors,
  Fonts: ThemeFonts,
  Layout: ThemeLayout,
  error?: string,
) =>
  StyleSheet.create({
    dropdownContainer: {
      width: '100%',
    },
    container: {
      borderRadius: 1000,
      paddingHorizontal: 20,
      paddingVertical: 10,
      backgroundColor: 'transparent',
      borderWidth: 1,
      borderColor: error ? Colors.lightRed : Colors.white,
    },
    dropdown: {},
    dropdownStyle: {
      // marginLeft: -20,
      marginTop: 10,
      borderRadius: 20,
      borderWidth: 0,
      overflow: 'hidden',
      backgroundColor: Colors.backgroundColor2,
    },
    placeholderStyle: {
      ...Fonts.font500,
      ...Fonts.defaultFontSize,
      color: error ? Colors.lightRed : Colors.lightGrey,
    },
    selectedTextStyle: {
      ...Fonts.font500,
      ...Fonts.defaultFontSize,
      color: Colors.white,
    },
    selectedTextStyle2: {
      ...Fonts.font500,
      ...Fonts.defaultFontSize,
      color: Colors.lightGrey,
    },
    iconStyle: {
      width: 20,
      height: 20,
    },
    inputSearchStyle: {
      height: 40,
      ...Fonts.font500,
      ...Fonts.smallFontSize,
      color: Colors.black,
    },
    errorText: {
      ...Fonts.font500,
      ...Fonts.smallFontSize,
      color: Colors.lightRed,
      marginTop: 10,
    },
  });

export default DropdownComponent;
