import {View, Text, StyleSheet, GestureResponderEvent} from 'react-native';
import React from 'react';
import {Button, Calendar} from '.';
import {useTheme} from '../../hooks';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../theme/theme.type';
import { CalendarPickerProps } from 'react-native-calendar-picker';

interface CustomDateRangeProps extends CalendarPickerProps {
  handleSubmit: (dates: {startDate: string; endDate: string}) => void;
  allowRangeSelection?: boolean;
}

const CustomDateRange: React.FC<CustomDateRangeProps> = (props) => {
  const [calendarDate, setCalendarDate] = React.useState<{
    startDate: string;
    endDate: string;
  }>({startDate: '', endDate: ''});

  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  return (
    <View style={{width: '100%'}}>
      <Calendar
        {...props}
        // allowRangeSelection={props.allowRangeSelection}
        // onDateChange={props.onDateChange}
        
        // onDateChange={(date, type) => {
        //   if (type === 'START_DATE')
        //     setCalendarDate(prevVal => ({
        //       ...prevVal,
        //       startDate: date.toISOString().split('T')[0],
        //     }));
        //   else
        //     setCalendarDate(prevVal => ({
        //       ...prevVal,
        //       endDate: date.toISOString().split('T')[0],
        //     }));
        // }}
      />

      <Button
        label="Apply"
        withGradient={false}
        style={{borderRadius: 100}}
        textStyle={Fonts.mediumFontSize}
        disabled={!calendarDate.startDate || !calendarDate.endDate}
        onPress={() => props.handleSubmit(calendarDate)}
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
    dropdown: {
      ...Layout.row,
      ...Layout.alignItemsCenter,
      ...Layout.justifyContentCenter,
      marginBottom: 20,
    },
    dropdownLabel: {
      ...Fonts.font600,
      ...Fonts.defaultFontSize,
      color: Colors.white,
      marginRight: 10,
    },
  });

export default CustomDateRange;
