import { View, StyleSheet } from 'react-native';
import React from 'react';
import { Button, Calendar } from '.';
import { useTheme } from '../../hooks';
import { ThemeColors, ThemeFonts, ThemeLayout } from '../../theme/theme.type';
import { CalendarPickerProps } from 'react-native-calendar-picker';

interface SingleDatePickerProps extends CalendarPickerProps {
  handleSubmit: (date: string) => void;
  allowBackwardRangeSelect?:boolean
}

const SingleDatePicker: React.FC<SingleDatePickerProps> = (props) => {
  const [selectedDate, setSelectedDate] = React.useState<string>('');

  const { Colors, Fonts, Layout } = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  const handleDateChange = (date: any) => {
    const formattedDate = date.toISOString().split('T')[0];
    setSelectedDate(formattedDate);
    console.log('Date Selected ===>', formattedDate);
  };

  return (
    <View style={{ width: '100%' }}>
      <Calendar
        {...props}
        allowBackwardRangeSelect={props.allowBackwardRangeSelect}
        allowRangeSelection={false}
        onDateChange={handleDateChange}
      />

      <Button
        label="Apply"
        withGradient={false}
        style={{ borderRadius: 100, marginTop: 10 }}
        textStyle={Fonts.mediumFontSize}
        disabled={!selectedDate}
        onPress={() => {
          props.handleSubmit(selectedDate);
        }}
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

export default SingleDatePicker;
