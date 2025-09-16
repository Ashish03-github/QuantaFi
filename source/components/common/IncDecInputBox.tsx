import {
  View,
  Text,
  StyleSheet,
  TextInput,
  GestureResponderEvent,
  TextInputProps,
} from 'react-native';
import React from 'react';
import {useTheme} from '../../hooks';
import Button from './Button';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../theme/theme.type';

interface IncDecInputBoxProps extends TextInputProps {
  onDecrement?: (event: GestureResponderEvent) => void;
  onIncrement?: (event: GestureResponderEvent) => void;
}

const IncDecInputBox: React.FC<IncDecInputBoxProps> = props => {
  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  return (
    <View style={styles.container}>
      <Button
        testID="dec-btn"
        icon="minus"
        withGradient={false}
        style={styles.button}
        iconColor={Colors.backgroundColor}
        iconSize={20}
        onPress={props.onDecrement}
      />
      <View style={styles.textBoxContainer}>
        <Text style={styles.textBoxContainerSymbol}>$</Text>
        <TextInput
          {...props}
          placeholderTextColor={Colors.lightGrey}
          style={styles.textBox}
        />
      </View>
      <Button
        testID="inc-btn"
        icon="plus"
        withGradient={false}
        style={styles.button}
        iconColor={Colors.backgroundColor}
        iconSize={20}
        onPress={props.onIncrement}
      />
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
    },
    button: {
      backgroundColor: Colors.primaryColor,
      paddingVertical: 8,
      paddingHorizontal: 8,
    },
    textBoxContainer: {
      ...Layout.row,
      ...Layout.alignItemsCenter,
    },
    textBoxContainerSymbol: {
      ...Fonts.font600,
      ...Fonts.sz40,
      color: Colors.white,
    },
    textBox: {
      ...Fonts.font300,
      ...Fonts.sz40,
      color: Colors.white,
    },
  });

export default IncDecInputBox;
