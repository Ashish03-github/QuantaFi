import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Dropdown from '../../common/Dropdown'; // adjust path if needed
import { useTheme } from '../../../hooks';
import { ThemeColors, ThemeFonts, ThemeLayout } from '../../../theme/theme.type';
import { scale } from '../../../theme/scale';
import { SCREEN_HEIGHT } from '../../../theme/layout';
import config from './config';

interface NotificationPreferencesSectionProps {
  state: {
    daysBefore: { value: string; error: string };
    timeOfDay: { value: string; error: string };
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

  return (
    <View style={{ marginTop: 20 }}>
      <View>
        <Text style={styles.preferenceText}>{config.preferenceText}</Text>
      </View>
      <View style={{ flexDirection: 'row', paddingTop: 8 }}>
        <View style={{ flex: 0.5 }}>
          <Text style={styles.userNotificationPreferenc}>{config.dayBeforeDate}</Text>
          <Dropdown
            value={state.daysBefore.value}
            placeholder={state.daysBefore.value}
            onChange={item =>
              setState(prev => ({
                ...prev,
                daysBefore: { value: item.value, error: '' },
              }))
            }
            dropdownPosition="top"
            data={DaysBeforeDueDate}
            placeholderTextStyle={styles.selectedTextStyle}
            selectedTextStyle={styles.selectedTextStyle}
            containerStyle={styles.dropDownContainerStyle}
            style={styles.dropDownStyle}
          />
        </View>
        <View style={{ flex: 0.5 }}>
          <Text style={styles.userNotificationPreferenc}>{config.timeForNotification}</Text>
          <Dropdown
            dropdownPosition="top"
            value={state.timeOfDay.value}
            placeholder={state.timeOfDay.value}
            onChange={item =>
              setState(prev => ({
                ...prev,
                timeOfDay: { value: item.value, error: '' },
              }))
            }
            data={generateTimeSlots()}
            placeholderTextStyle={styles.selectedTextStyle}
            selectedTextStyle={styles.selectedTextStyle}
            containerStyle={styles.dropDownContainerStyle}
            style={styles.dropDownStyle}
          />
        </View>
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
