import {View} from 'react-native';
import React from 'react';
import {Button, Calendar} from '.';
import {useTheme} from '../../hooks';
import {CalendarPickerProps} from 'react-native-calendar-picker';

interface SingleDatePickerProps extends CalendarPickerProps {
  handleSubmit: (date: string) => void;
  allowBackwardRangeSelect?: boolean;
}

const SingleDatePicker: React.FC<SingleDatePickerProps> = props => {
  const [selectedDate, setSelectedDate] = React.useState<string>('');

  const {Fonts} = useTheme();

  const handleDateChange = (date: any) => {
    const formattedDate = date.toISOString().split('T')[0];
    setSelectedDate(formattedDate);
    // console.log('Date Selected ===>', formattedDate);
  };

  return (
    <View style={{width: '100%'}}>
      <Calendar
        {...props}
        allowBackwardRangeSelect={props.allowBackwardRangeSelect}
        allowRangeSelection={false}
        onDateChange={handleDateChange}
      />

      <Button
        label="Apply"
        withGradient={false}
        style={{borderRadius: 100, marginTop: 10}}
        textStyle={Fonts.mediumFontSize}
        disabled={!selectedDate}
        onPress={() => {
          props.handleSubmit(selectedDate);
        }}
      />
    </View>
  );
};

export default SingleDatePicker;
