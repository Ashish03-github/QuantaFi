import React from 'react';
import type {PropsWithChildren} from 'react';
import {StyleProp, StyleSheet, Text, TextProps, TextStyle, View, ViewStyle} from 'react-native';
import {Dropdown} from 'react-native-element-dropdown';
import {useTheme} from '../../hooks';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../theme/theme.type';
import {SCREEN_WIDTH} from '../../theme/layout';
import { scale } from '../../theme/scale';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Calander from '../../../assets/icons/Calander';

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
  label?:string,
  labelStyle?:StyleProp<TextStyle>
  renderCustomRightIcon?: string | JSX.Element,
  isSpecialDropdown?: boolean,
  errorTextStyle?: StyleProp<TextStyle>
  dropDownStyle?: StyleProp<ViewStyle>
  itemContainerStyle?:StyleProp<ViewStyle>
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
        <View style={props.isSpecialDropdown ? styles.customIconRowContainerStyle : {}}>
          <View style={props.isSpecialDropdown? styles.dropdownContainerWidth:{}}>
            { 
              props.label && 
              <Text 
                style={[
                  props.error?{...styles.labelStyle,color:Colors.lightRed}:styles.labelStyle,props.labelStyle
              ]}>
                  {props.label}
              </Text>
            }
            <Dropdown
              // style={[styles.dropdown, isFocus && {borderColor: 'blue'}]}
              style={[styles.dropdown]}
              containerStyle={[styles.dropdownStyle,{width:100},props.dropDownStyle]}
              dropdownPosition={props.dropdownPosition}
              placeholderStyle={[styles.placeholderStyle,props.placeholderTextStyle]}
              selectedTextStyle={[styles.selectedTextStyle,props.selectedTextStyle]}
              itemTextStyle={[styles.selectedTextStyle2,{fontSize:12}]}
              activeColor={Colors.backgroundColor}
              itemContainerStyle={[{},props.itemContainerStyle]}
              inputSearchStyle={styles.inputSearchStyle}
              showsVerticalScrollIndicator={false}
              iconStyle={styles.iconStyle}
              data={props.data}
              search={false}
              searchPlaceholder="Search..."
              maxHeight={400}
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

          {props.renderCustomRightIcon ? (
            typeof props.renderCustomRightIcon === 'string' ? (
              <View style={{width:"20%",justifyContent:"center",alignItems:"center"}}>
                <Icon name={props.renderCustomRightIcon} size={25} color={Colors.primaryColor} />
              </View>
            ) : (
              <View style={{width:"20%",justifyContent:"center",alignItems:"center"}}>
                {props.renderCustomRightIcon}
              </View>
            )
          ) : null}
        </View>
      </View>
      {props.error && <Text style={[styles.errorText,props.errorTextStyle]}>{props.error}</Text>}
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
    labelStyle:{
      ...Fonts.font600,
      ...Fonts.sz13,
      // marginTop:scale(-4),
      color:Colors.primaryColor,
    },
    dropdownContainerWidth:{width:"85%"},
    customIconRowContainerStyle:{
      flexDirection:"row"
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
