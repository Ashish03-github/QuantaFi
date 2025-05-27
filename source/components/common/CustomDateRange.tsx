// import {View, Text, StyleSheet, GestureResponderEvent} from 'react-native';
// import React from 'react';
// import {Button, Calendar} from '.';
// import {useTheme} from '../../hooks';
// import {ThemeColors, ThemeFonts, ThemeLayout} from '../../theme/theme.type';
// import { CalendarPickerProps } from 'react-native-calendar-picker';

// interface CustomDateRangeProps extends CalendarPickerProps {
//   handleSubmit: (dates: {startDate: string; endDate: string}) => void;
//   allowRangeSelection?: boolean;
// }

// const CustomDateRange: React.FC<CustomDateRangeProps> = (props) => {
//   const [calendarDate, setCalendarDate] = React.useState<{
//     startDate: string;
//     endDate: string;
//   }>({startDate: '', endDate: ''});

//   const {Colors, Fonts, Layout} = useTheme();
//   const styles = React.useMemo(
//     () => stylesFn(Colors, Fonts, Layout),
//     [Colors, Fonts, Layout],
//   );

//   return (
//     <View style={{width: '100%'}}>
//       <Calendar
//         {...props}
//         // allowRangeSelection={props.allowRangeSelection}
//         // onDateChange={props.onDateChange}
        
//         onDateChange={(date, type) => {
//           if (type === 'START_DATE')
//             setCalendarDate(prevVal => ({
//               ...prevVal,
//               startDate: date.toISOString().split('T')[0],
//             }));
//           else
//             setCalendarDate(prevVal => ({
//               ...prevVal,
//               endDate: date.toISOString().split('T')[0],
//             }));
//         }}
//       />

//       <Button
//         label="Apply"
//         withGradient={false}
//         style={{borderRadius: 100}}
//         textStyle={Fonts.mediumFontSize}
//         disabled={!calendarDate.startDate || !calendarDate.endDate}
//         onPress={() => props.handleSubmit(calendarDate)}
//       />
//     </View>
//   );
// };

// const stylesFn = (
//   Colors: ThemeColors,
//   Fonts: ThemeFonts,
//   Layout: ThemeLayout,
// ) =>
//   StyleSheet.create({
//     dropdown: {
//       ...Layout.row,
//       ...Layout.alignItemsCenter,
//       ...Layout.justifyContentCenter,
//       marginBottom: 20,
//     },
//     dropdownLabel: {
//       ...Fonts.font600,
//       ...Fonts.defaultFontSize,
//       color: Colors.white,
//       marginRight: 10,
//     },
//   });

// export default CustomDateRange;

import {View, StyleSheet} from 'react-native';
import React from 'react';
import {Button, Calendar} from '.';
import {useTheme} from '../../hooks';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../theme/theme.type';
import {CalendarPickerProps} from 'react-native-calendar-picker';

interface CustomDateRangeProps extends CalendarPickerProps {
  handleSubmit: (dates: {startDate: string; endDate: string}) => void;
  allowBackwardRangeSelect:boolean,
}

const CustomDateRange: React.FC<CustomDateRangeProps> = ({
  minDate,
  maxDate,
  handleSubmit,
  allowBackwardRangeSelect,
  ...rest
}) => {
  const [calendarDate, setCalendarDate] = React.useState({
    startDate: '',
    endDate: '',
  });

  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(() => stylesFn(Colors, Fonts, Layout), [Colors, Fonts, Layout]);

  const handleRangeChange = (
    date: Date | null,
    type?: 'START_DATE' | 'END_DATE'
  ) => {
    if (!date) return;
    const formatted = date.toISOString().split('T')[0];

    setCalendarDate(prev => {
      const prevStart = new Date(prev.startDate);
      const newDate = new Date(formatted);
      if (prev.startDate && prev.endDate) {
        if (newDate < prevStart) {
          return {...prev, startDate: formatted};
        } else {
          return {...prev, endDate: formatted};
        }
      }

      if (type === 'START_DATE') {
        return {...prev, startDate: formatted};
      } else if (type === 'END_DATE') {
        return {...prev, endDate: formatted};
      }

      return prev;
    });
  };


  return (
    <View style={{width: '100%'}}>
      <Calendar
        {...rest}
        // @ts-ignore
        minDate={minDate}
        // @ts-ignore
        maxDate={maxDate}
        allowRangeSelection={true}
        onDateChange={handleRangeChange}
        selectedStartDate={calendarDate.startDate}
        selectedEndDate={calendarDate.endDate}
        allowBackwardRangeSelect={allowBackwardRangeSelect}
      />

      <Button
        label="Apply"
        withGradient={false}
        style={{borderRadius: 100, marginTop: 10}}
        textStyle={Fonts.mediumFontSize}
        disabled={!calendarDate.startDate || !calendarDate.endDate}
        onPress={() => handleSubmit(calendarDate)}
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

