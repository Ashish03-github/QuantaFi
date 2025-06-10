import React, { useEffect, useState } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import CalendarPicker from 'react-native-calendar-picker';
import { useTheme } from '../../hooks';
import { ThemeColors, ThemeFonts, ThemeLayout } from '../../theme/theme.type';
import Button from './Button';

interface SingleDatePickerProps {
  selectedDate: Date | string;
  setSelectedDate: (date: Date) => void;
  minDate?: Date | string;
  maxDate?: Date | string;
  allowRangeSelection?: boolean;
  allowBackwardRangeSelect: boolean;
  handleSubmit: (date: Date) => void;
  type: 'start' | 'end';
}

const SingleDatePicker: React.FC<SingleDatePickerProps> = ({
  selectedDate,
  setSelectedDate,
  minDate,
  maxDate,
  allowRangeSelection = false,
  allowBackwardRangeSelect,
  handleSubmit,
}) => {
  const { Colors, Fonts, Layout } = useTheme();
  const styles = React.useMemo(() => stylesFn(Colors, Fonts, Layout), [Colors, Fonts, Layout]);

  const [internalDate, setInternalDate] = useState<Date>(
    selectedDate instanceof Date
      ? selectedDate
      : selectedDate
      ? new Date(selectedDate)
      : new Date()
  );

  useEffect(() => {
    if (selectedDate) {
      const date = selectedDate instanceof Date ? selectedDate : new Date(selectedDate);
      if (!isNaN(date.getTime())) {
        setInternalDate(date);
      }
    }
  }, [selectedDate]);

  const parseDate = (d?: Date | string): Date | undefined => {
    if (!d) return undefined;
    const date = new Date(d);
    return isNaN(date.getTime()) ? undefined : date;
  };

  const handleDateChange = (date: Date) => {
    const formattedDate = date.toISOString().slice(0, 10); // Format: YYYY-MM-DD
    setSelectedDate(formattedDate as unknown as Date); // Casting because prop expects Date, but we're passing string
    setInternalDate(date);

    if (Platform.OS === 'ios') {
      handleSubmit(formattedDate as unknown as Date); // Consistent format
    }
  };

  return (
    <View style={styles.container}>
      <CalendarPicker
        key={Platform.OS} // ensure rerender between iOS and Android
        selectedStartDate={Platform.OS === 'android' ? internalDate : undefined}
        initialDate={internalDate}
        onDateChange={handleDateChange}
        allowRangeSelection={false}
        allowBackwardRangeSelect={allowBackwardRangeSelect}
        minDate={parseDate(minDate)}
        maxDate={parseDate(maxDate)}
        selectedDayColor={Colors.backgroundColor2}
        selectedDayTextColor={Colors.primaryColor}
        todayBackgroundColor={Colors.backgroundColor2}
        todayTextStyle={{ color: Colors.primaryColor }}
        disabledDatesTextStyle={{ color: Colors.grey }}
        textStyle={styles.textStyle}
        monthTitleStyle={{ color: Colors.white }}
        yearTitleStyle={{ color: Colors.white }}
        previousTitleStyle={{ color: Colors.white }}
        nextTitleStyle={{ color: Colors.white }}
      />

      <Button
        label="Apply"
        withGradient={false}
        disabled={!selectedDate}
        textStyle={Fonts.mediumFontSize}
        style={{borderRadius: 100, marginTop: 10}}
        onPress={() => handleSubmit(internalDate.toISOString().slice(0, 10) as unknown as Date)}
      />
    </View>
  );
};

const stylesFn = (
  Colors: ThemeColors,
  Fonts: ThemeFonts,
  Layout: ThemeLayout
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

export default SingleDatePicker;


