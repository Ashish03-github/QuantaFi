import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Dropdown from '../../common/Dropdown'; // adjust path if needed
import { useTheme } from '../../../hooks';
import { ThemeColors, ThemeFonts, ThemeLayout } from '../../../theme/theme.type';
import { scale } from '../../../theme/scale';
import config from './config';
import DropdownComponent from '../../common/Dropdown';
import { DaysBeforeDueDate as WeekList } from './config';

interface NotificationPreferencesSectionProps {
  state: {
    daysBefore: { value: string; error: string };
    // timeOfDay: { value: string; error: string };
  };
  setState: React.Dispatch<React.SetStateAction<any>>;
  DaysBeforeDueDate: Array<{ label: string; value: string }>;
  generateTimeSlots: () => Array<{ label: string; value: string }>;
}

const NotificationPreferencesSection: React.FC<NotificationPreferencesSectionProps> = ({
  state,
  setState,
  DaysBeforeDueDate,
  generateTimeSlots,
}) => {
  const { Colors, Fonts, Layout } = useTheme();
  const styles = React.useMemo(() => styleFn(Colors, Fonts, Layout), [Colors, Fonts, Layout]);
  const [ notificationReminder, setNotificationReminder ] = useState<{label:string,value:string}>()

  // const timeOfTheDay = React.useMemo(() => {
  //   const timeSlots = generateTimeSlots();
  //   return timeSlots.find(item => item.value === state.timeOfDay.value) || { label: '', value: '' };
  // }, [state.timeOfDay.value, generateTimeSlots]);
  
  
  const dayBeforeTheDueDate = React.useMemo(()=>{
    return DaysBeforeDueDate.find(item => item.value === state.daysBefore.value) || { label:'', value:'' }
  },[state.daysBefore.value, DaysBeforeDueDate])

  // React.useEffect(()=>{
  //   const GetNotificationReminderDays = () => {
  //     setNotificationReminder(
  //       DaysBeforeDueDate.find(item => item.value === state.daysBefore.value) || { label:'', value:'' }
  //     )
  //   }
  //   GetNotificationReminderDays()
  // },[])

  
  // const dayBeforeTheDueDate = DaysBeforeDueDate.find(item => item.value === state.daysBefore.value) || { label:'', value:'' }
  // console.log("Days before due date",dayBeforeTheDueDate);

  return (
    <View style={{ marginTop: 20 }}>
      <View>
        <Text style={styles.preferenceText}>{config.preferenceText}</Text>
      </View>
      <View style={{ flexDirection: 'row', paddingTop: 8 }}>
        <View style={{ flex: 0.5 }}>
          <Text style={styles.userNotificationPreferenc}>{config.dayBeforeDate}</Text>
          <Dropdown
            data={DaysBeforeDueDate}
            value={state.daysBefore.value}
            placeholder={dayBeforeTheDueDate.label}
            onChange={item =>
              setState((prev:NotificationPreferencesSectionProps['state']) => ({
                ...prev,
                daysBefore: { value: item.value, error: '' },
              }))
            }
            dropdownPosition="top"
            placeholderTextStyle={styles.selectedTextStyle}
            selectedTextStyle={styles.selectedTextStyle}
            containerStyle={styles.dropDownContainerStyle}
            style={styles.dropDownStyle}
          />
        </View>
        {/* <View style={{ flex: 0.5 }}>
          <Text style={styles.userNotificationPreferenc}>{config.timeForNotification}</Text>
          <Dropdown
            dropdownPosition="top"
            data={generateTimeSlots()}
            value={state.timeOfDay.value ? timeOfTheDay.value : "11:00"}
            placeholder={state.timeOfDay.value ? timeOfTheDay.label : "11:00 AM"}
            onChange={item =>
              setState(prev => ({
                ...prev,
                timeOfDay: { value: item.value, error: '' },
              }))
            }
            placeholderTextStyle={styles.selectedTextStyle}
            selectedTextStyle={styles.selectedTextStyle}
            containerStyle={styles.dropDownContainerStyle}
            style={styles.dropDownStyle}
          />
        </View> */}
      </View>
    </View>
  );
};

const styleFn = (Colors: ThemeColors, Fonts: ThemeFonts, Layout: ThemeLayout) =>
  StyleSheet.create({
    sepratorLineStyle: {
      marginTop: 30,
      borderWidth: 0.5,
      borderColor: Colors.backgroundColor2,
    },
    dropDownStyle: {
      paddingVertical: 4,
      marginTop: 10,
      paddingHorizontal: 10,
    },
    dropdownItemContainerStyle: {
      width: Layout.screenWidth.width - 60,
      marginLeft: scale(-20),
    },
    userNotificationPreferenc: {
      color: Colors.white,
      ...Fonts.font500,
      ...Fonts.sz10,
    },
    dropDownContainerStyle: {
      paddingVertical: 0,
      width: scale(90),
    },
    selectedTextStyle: {
      ...Fonts.extraSmallFontSize,
    },
    preferenceText: {
      // {color:"white",fontSize:14},
      color: Colors.white,
      ...Fonts.sz14,
      ...Fonts.font500,
    }
  });

export default NotificationPreferencesSection;
