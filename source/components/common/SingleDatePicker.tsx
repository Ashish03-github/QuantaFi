// import {View} from 'react-native';
// import React, { SetStateAction } from 'react';
// import {Button, Calendar} from '.';
// import {useTheme} from '../../hooks';
// import {CalendarPickerProps} from 'react-native-calendar-picker';

// interface SingleDatePickerProps extends CalendarPickerProps {
//   type?: "start" | "end"
//   selectedDate:Date | string,
//   setSelectedDate: React.Dispatch<SetStateAction<Date | string>>;
//   handleSubmit: (date: Date | string) => void;
//   allowBackwardRangeSelect: boolean;
// }

// const SingleDatePicker: React.FC<SingleDatePickerProps> = ({
//   type,
//   minDate,
//   maxDate,
//   selectedDate,
//   handleSubmit,
//   setSelectedDate,
//   allowBackwardRangeSelect,
//   ...props
// }) => {  

//   const {Fonts} = useTheme();

//   const handleDateChange = (date: any) => {
//     const formattedDate = date.toISOString().split('T')[0];
//     setSelectedDate(formattedDate);
//   };


//   return (
//     <View style={{width: '100%'}}>
//       <Calendar
//         {...props}
//         allowRangeSelection={false}
//         onDateChange={handleDateChange}
//         selectedStartDate={selectedDate}
//         allowBackwardRangeSelect={allowBackwardRangeSelect}
//         minDate={typeof minDate === 'string' || minDate instanceof Date ? new Date(minDate) : undefined}
//         maxDate={typeof maxDate === 'string' || maxDate instanceof Date ? new Date(maxDate) : undefined}
//       />

//       <Button
//         label="Apply"
//         withGradient={false}
//         style={{borderRadius: 100, marginTop: 10}}
//         textStyle={Fonts.mediumFontSize}
//         disabled={!selectedDate}
//         onPress={() => handleSubmit(selectedDate)}
//       />
//     </View>
//   );
// };

// export default SingleDatePicker;
import {View} from 'react-native';
import React, { SetStateAction } from 'react';
import {Button, Calendar} from '.';
import {useTheme} from '../../hooks';
import {CalendarPickerProps} from 'react-native-calendar-picker';

interface SingleDatePickerProps extends CalendarPickerProps {
  type?: "start" | "end";
  selectedDate: Date | string;
  setSelectedDate: React.Dispatch<SetStateAction<Date | string>>;
  handleSubmit: (date: Date | string) => void;
  allowBackwardRangeSelect: boolean;
}

const SingleDatePicker: React.FC<SingleDatePickerProps> = ({
  type,
  selectedDate,
  handleSubmit,
  setSelectedDate,
  allowBackwardRangeSelect,
  minDate,
  maxDate,
  ...props
}) => {
  const {Fonts} = useTheme();

  const handleDateChange = (date: any) => {
    setSelectedDate(date.toISOString().split('T')[0]);
  };

  return (
    <View style={{width: '100%'}}>
      
      <Calendar
        {...props}
        // @ts-ignore
        minDate={minDate}
        // @ts-ignore
        maxDate={maxDate}
        allowRangeSelection={false}
        onDateChange={handleDateChange}
        selectedStartDate={selectedDate}
        allowBackwardRangeSelect={allowBackwardRangeSelect}
      />

      <Button
        label="Apply"
        withGradient={false}
        disabled={!selectedDate}
        textStyle={Fonts.mediumFontSize}
        style={{borderRadius: 100, marginTop: 10}}
        onPress={() => handleSubmit(selectedDate)}
      />
    </View>
  );
};

export default SingleDatePicker;
