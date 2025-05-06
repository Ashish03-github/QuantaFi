import {View, Text, StyleSheet} from 'react-native';
import React from 'react';
import CalendarPicker, {
  CalendarPickerProps,
  DateChangedCallback,
} from 'react-native-calendar-picker';
import {useTheme} from '../../hooks';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../theme/theme.type';

interface CalendarProps extends CalendarPickerProps {
  onDateChange?: DateChangedCallback;
  allowRangeSelection?:boolean
}

const Calendar: React.FC<CalendarProps> = (props:CalendarProps) => {
  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );
  return (
    <View>
      <CalendarPicker
        {...props}
        scrollable
        textStyle={styles.textStyle}
        onDateChange={props.onDateChange}
        width={Layout.screenWidth.width - 20}
        selectedDayColor={Colors.backgroundColor2}
        selectedDayTextColor={Colors.primaryColor}
        disabledDatesTextStyle={{color: Colors.grey}}
        todayBackgroundColor={Colors.backgroundColor2}
        allowRangeSelection={props.allowRangeSelection}
        allowBackwardRangeSelect={props.allowBackwardRangeSelect}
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
    textStyle: {
      ...Fonts.font600,
      ...Fonts.defaultFontSize,
      color: Colors.lightGrey,
    },
  });

export default Calendar;
