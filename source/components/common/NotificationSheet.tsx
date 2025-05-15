import {View, Text} from 'react-native';
import React from 'react';
import {useDispatch} from 'react-redux';
import Button from './Button';
import useBottomSheetStyles from './useBottomSheetStyles';

interface NotificationSheetProps {
  content?: string;
  onLogoutCancel?: () => void;
}

const NotificationSheet: React.FC<NotificationSheetProps> = props => {
  const dispatch = useDispatch();
  const {styles} = useBottomSheetStyles();

  return (
    <View style={styles.container}>
      <Text numberOfLines={2} style={[styles.notificationText]}>{props.content}</Text>
      <View style={styles.buttons}>
        <Button
          label="Close"
          withGradient={false}
          style={styles.cancelNotification}
          textStyle={styles.cancelNotificationText}
          onPress={props.onLogoutCancel}
        />
      </View>
    </View>
  );
};

export default NotificationSheet;
