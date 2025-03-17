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
        // allowRangeSelection
        allowRangeSelection={props.allowRangeSelection}
        allowBackwardRangeSelect={props.allowBackwardRangeSelect}
        onDateChange={props.onDateChange}
        selectedDayTextColor={Colors.primaryColor}
        selectedDayColor={Colors.backgroundColor2}
        todayBackgroundColor={Colors.backgroundColor2}
        textStyle={styles.textStyle}
        width={Layout.screenWidth.width - 20}
        disabledDatesTextStyle={{color: Colors.grey}}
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
