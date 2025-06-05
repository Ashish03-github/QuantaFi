import {View, Text} from 'react-native';
import React from 'react';
import {useDispatch} from 'react-redux';
import Button from './Button';
import useBottomSheetStyles from './useBottomSheetStyles';
import { useTheme } from '../../hooks';

interface NotificationSheetProps {
  content?: string;
  isSnoozable?:boolean
  onCancel?: () => void;
  onSnooze?:()=>void
  onPress?:()=>void
}

const NotificationSheet: React.FC<NotificationSheetProps> = props => {
  const dispatch = useDispatch();
  const { Layout } = useTheme()
  const {styles} = useBottomSheetStyles();

  return (
    <View style={styles.container}>
      <Text numberOfLines={2} style={[styles.notificationText]}>{props.content}</Text>
      <View style={[Layout.row, styles.buttons]}>
        {/* <Button
          label="Check notifications"
          withGradient={false}
          style={styles.goToNotificationScreenButton}
          textStyle={styles.cancelNotificationText}
          onPress={props.onPress}
        /> */}

        {
          props.isSnoozable ? (
            <Button
              label="Snooze Reminder"
              withGradient={false}
              style={styles.cancelNotification}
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
        <Button
          label="Close"
          withGradient={false}
          style={styles.cancelNotification}
          textStyle={styles.cancelNotificationText}
          onPress={props.onCancel}
        />
      </View>
    </View>
  );
};

export default NotificationSheet;
