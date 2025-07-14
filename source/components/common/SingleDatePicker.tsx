import React, { useEffect, useState } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import CalendarPicker from 'react-native-calendar-picker';
import moment from 'moment';
import { useTheme } from '../../hooks';
import { ThemeColors, ThemeFonts, ThemeLayout } from '../../theme/theme.type';
import Button from './Button';
import { moderateScale } from '../../theme/scale';

interface SingleDatePickerProps {
  testID?:string;
  selectedDate: Date | string;
  setSelectedDate: (date: string) => void;
  minDate?: Date | string;
  maxDate?: Date | string;
  allowRangeSelection?: boolean;
  allowBackwardRangeSelect: boolean;
  handleSubmit: (date: string) => void;
  type: 'start' | 'end';
}

const SingleDatePicker: React.FC<SingleDatePickerProps> = ({
  testID,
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

  const [internalDate, setInternalDate] = useState<Date>(() => {
    const parsed = moment(selectedDate).startOf('day');
    return parsed.isValid() ? parsed.toDate() : new Date();
  });

  useEffect(() => {
    if (selectedDate) {
      const parsed = moment(selectedDate).startOf('day');
      if (parsed.isValid()) {
        setInternalDate(parsed.toDate());
      }
    }
  }, [selectedDate]);

  const parseDate = (d?: Date | string): Date | undefined => {
    if (!d) return undefined;
    const parsed = moment(d).startOf('day');
    return parsed.isValid() ? parsed.toDate() : undefined;
  };

  const handleDateChange = (date: Date) => {
    const localDate = moment(date).startOf('day');
    const formatted = localDate.format('YYYY-MM-DD');
    setInternalDate(localDate.toDate());
    setSelectedDate(formatted);
  };

  return (
    <View testID={testID} style={styles.container}>
      <CalendarPicker
        key={Platform.OS}
        selectedStartDate={internalDate}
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
        testID="apply-button"
        withGradient={false}
        disabled={!selectedDate}
        textStyle={Fonts.mediumFontSize}
        style={{ 
          borderRadius: 100, 
          marginTop: moderateScale(30),
          marginHorizontal:moderateScale(16)
        }}
        onPress={() => handleSubmit(moment(internalDate).format('YYYY-MM-DD'))}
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
