import {View, TextInput, TextInputProps, StyleSheet, Text} from 'react-native';
import React, {useState} from 'react';
import {useTheme} from '../../../../hooks';
import {
  ThemeColors,
  ThemeFonts,
  ThemeLayout,
} from '../../../../theme/theme.type';
import Dollar from '../../../../../assets/icons/Dollar';
import {scale, verticalScale} from '../../../../theme/scale';

interface BudgetAmountFieldProps extends TextInputProps {
  value?: string;
  onChangeText?: (text: string) => void;
}

const BudgetAmountField: React.FC<BudgetAmountFieldProps> = ({
  value,
  onChangeText,
  ...props
}) => {
  const {Colors, Fonts, Layout} = useTheme();
  const [isFocused, setIsFocused] = useState(false);
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout, isFocused),
    [Colors, Fonts, Layout, isFocused],
  );

  return (
    <View style={styles.container}>
      <View style={styles.inputContainer}>
        <View style={styles.iconContainer}>
          <Text style={styles.dollarText}> $ </Text>
        </View>
        <TextInput
          {...props}
          value={value}
          onChangeText={onChangeText}
          style={styles.input}
          placeholderTextColor={Colors.lightGrey}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          allowFontScaling={false}
        />
      </View>
    </View>
  );
};

const stylesFn = (
  Colors: ThemeColors,
  Fonts: ThemeFonts,
  Layout: ThemeLayout,
  isFocused: boolean,
) =>
  StyleSheet.create({
    container: {
      width: '100%',
      marginBottom: verticalScale(10),
      borderWidth: 1,
      // minHeight: verticalScale(45),
      // borderColor: Colors.primaryColor,
      borderRadius: scale(8),
      borderColor: isFocused
        ? Colors.primaryColor
        : 'rgba(136, 225, 250, 0.25)',
    },
    inputContainer: {
      flexDirection: 'row',
      minHeight: verticalScale(45),
      marginBottom: scale(-5),
    },
    iconContainer: {
      margin: scale(12),
      justifyContent: 'center',
      alignItems: 'center',
    },
    dollarText: {
      ...Fonts.sz36,
      ...Fonts.font500,
      color: Colors.white,
    },
    input: {
      flex: 1,
      ...Fonts.sz36,
      ...Fonts.font500,
      color: Colors.white,
      // marginBottom: scale(-10),
    },
  });

export default BudgetAmountField;
