import React from 'react';
import {View, StyleSheet} from 'react-native';
import CalendarPicker from 'react-native-calendar-picker';
import {useTheme} from '../../hooks';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../theme/theme.type';

interface CalendarProps {
  onDateChange: (date: any) => void;
  selectedStartDate: Date | string;
  allowRangeSelection?: boolean;
  allowBackwardRangeSelect: boolean;
  minDate?: Date | string;
  maxDate?: Date | string;
}

const Calendar: React.FC<CalendarProps> = ({
  onDateChange,
  allowRangeSelection = false,
  selectedStartDate,
  allowBackwardRangeSelect,
  minDate,
  maxDate,
}) => {
  const {Colors, Fonts, Layout} = useTheme();

  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  const disabledDates = (date: Date) => {
    const today = new Date();
    if (minDate && !maxDate) {
      return new Date(date) < new Date(minDate);
    } else if (maxDate && !minDate) {
      return new Date(date) > new Date(maxDate);
    }
    return false;
  };

  return (
    <View style={styles.container}>
      <CalendarPicker
        onDateChange={onDateChange}
        selectedStartDate={selectedStartDate}
        allowRangeSelection={allowRangeSelection}
        allowBackwardRangeSelect={allowBackwardRangeSelect}
        minDate={minDate ? new Date(minDate) : undefined}
        maxDate={maxDate ? new Date(maxDate) : undefined}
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
