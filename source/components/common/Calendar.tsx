import React from 'react';
import {View, StyleSheet} from 'react-native';
import CalendarPicker from 'react-native-calendar-picker';
import {useTheme} from '../../hooks';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../theme/theme.type';
import moment from 'moment';

interface CalendarProps {
  onDateChange: (date: Date, type?: 'START_DATE' | 'END_DATE') => void;
  selectedStartDate?: Date | string | null;
  selectedEndDate?: Date | string | null;
  allowRangeSelection?: boolean;
  allowBackwardRangeSelect: boolean;
  minDate?: string | Date | null;
  maxDate?: string | Date | null;
}

const Calendar: React.FC<CalendarProps> = ({
  onDateChange,
  selectedStartDate,
  selectedEndDate,
  allowRangeSelection = false,
  allowBackwardRangeSelect,
  minDate,
  maxDate,
}) => {
  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(() => stylesFn(Colors, Fonts, Layout), [Colors, Fonts, Layout]);

  const parseDate = (date?: string | Date | null): Date | null => {
    if (!date) return null;
    if (typeof date === 'string') {
      return moment(date, 'YYYY-MM-DD').startOf('day').toDate(); // avoid timezone offset
    }
    return moment(date).startOf('day').toDate(); // normalize Date objects too
  };

  const handleDateChange = (date: any, type?: 'START_DATE' | 'END_DATE') => {
    const localDate = moment(date).startOf('day').toDate(); // normalize to local time
    onDateChange(localDate, type);
  };


  const disabledDates = (date: Date) => {
    const min = parseDate(minDate);
    const max = parseDate(maxDate);
    if (min && date < min) return true;
    if (max && date > max) return true;
    return false;
  };

  return (
    <View style={styles.container}>
      {/* @ts-ignore */}
      <CalendarPicker
        onDateChange={handleDateChange}
        allowRangeSelection={allowRangeSelection}
        allowBackwardRangeSelect={allowBackwardRangeSelect}
        /* @ts-ignore */
        selectedStartDate={parseDate(selectedStartDate)}
        /* @ts-ignore */
        selectedEndDate={allowRangeSelection ? parseDate(selectedEndDate) : undefined}
        initialDate={parseDate(selectedStartDate) || new Date()}
        minDate={parseDate(minDate) || undefined}
        maxDate={parseDate(maxDate) || undefined}
        disabledDates={disabledDates}
        disabledDatesTextStyle={{color: Colors.grey}}
        textStyle={styles.textStyle}
        selectedDayTextColor={Colors.primaryColor}
        selectedDayColor={Colors.backgroundColor2}
        todayTextStyle={{color: Colors.primaryColor}}
        todayBackgroundColor={Colors.backgroundColor2}
        monthTitleStyle={{color: Colors.white}}
        yearTitleStyle={{color: Colors.white}}
        previousTitleStyle={{color: Colors.white}}
        nextTitleStyle={{color: Colors.white}}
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
      paddingHorizontal: 10,
    },
    textStyle: {
      ...Fonts.font600,
      ...Fonts.defaultFontSize,
      color: Colors.lightGrey,
    },
  });

export default Calendar;
