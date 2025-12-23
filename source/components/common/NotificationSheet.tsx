import {View, Text, TouchableOpacity} from 'react-native';
import React from 'react';
import {useDispatch} from 'react-redux';
import Button from './Button';
import useBottomSheetStyles from './useBottomSheetStyles';
import { useTheme } from '../../hooks';
import SimpleButton from './SimpleButton';
import { scale } from '../../theme/scale';

interface NotificationSheetProps {
  content?: string;
  isSnoozable?:boolean
  onCancel?: () => void;
  onSnooze?:()=>void
  onPress?:()=>void
}

const NotificationSheet: React.FC<NotificationSheetProps> = props => {
  const dispatch = useDispatch();
  const { Layout } = useTheme();
  const {styles} = useBottomSheetStyles();

  // console.log("Props =>",props)

  return (
    <View style={styles.container}>
      <Text numberOfLines={2} style={[styles.notificationText]}>{props.content}</Text>
      <View style={[styles.buttons]}>
        {
          props.isSnoozable ? (
            <Button
              label="Snooze Reminder"
              withGradient={false}
              style={styles.snoozeReminder}
              textStyle={styles.cancelNotificationText}
              onPress={props.onSnooze}
            />
          ) : (
            <Button
              label="Check notifications"
              withGradient={false}
              style={styles.goToNotificationScreenButton}
              textStyle={styles.cancelNotificationText}
              onPress={props.onPress}
            />
          )
        }
        {/* <Button
          label="Close"
          withGradient={false}
          style={styles.cancelNotification}
          textStyle={styles.cancelNotificationText}
          onPress={props.onCancel}
        /> */}
        <SimpleButton
          testID="register-button"
          label="Close"
          style={styles.closeBtn}
          onPress={props.onCancel}
        />
      </View>
    </View>
  );
};

export default NotificationSheet;
