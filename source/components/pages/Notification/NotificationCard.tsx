import React, { useMemo, memo, Dispatch, SetStateAction } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import useNotificationStyle from './useNotificationStyle';
import { Notification } from '../../../hooks/index.type';
import { btnOpacity } from '../../../theme/variables';
import { useNavigation } from '@react-navigation/native';
import { DrawerNavigation } from '../../../navigation';
import { Button } from '../../common';
import { useTheme } from '../../../hooks';

interface INotificationCardProps {
  data: Notification;
  selectedNotification: string;
  setSelectedNotification: Dispatch<SetStateAction<string>>;
}

const NotificationCard = ({
  data,
  selectedNotification,
  setSelectedNotification,
}: INotificationCardProps) => {
  const { styles } = useNotificationStyle();
  const { Colors } = useTheme();
  const navigation = useNavigation<DrawerNavigation>();

  const isSelected = useMemo(() => selectedNotification === data._id, [selectedNotification, data._id]);

  const handleNavigate = (type:string) => {
    const screenMap = {
      bill: 'Bills',
      debt: 'Debt',
      budget: 'Budget',
      savingsGoal: 'Savings',
      expenseReminder:"Expenses"
    };
    // console.log("Notification type =>",type)

    const screen = screenMap[type];
    if (screen) navigation.navigate(screen);
  };

  const renderCardIcon = () => (
    <View style={styles.cardIconContainer}>
      <View style={styles.cardIcon}>
        <Text style={styles.cardIconText}>{data.message[0]}.</Text>
      </View>
    </View>
  );

  const renderText = () => (
    <View style={styles.notificationTextContainer}>
      <Text numberOfLines={isSelected ? 4 : 3} style={styles.notificationText}>
        {data.message}
      </Text>
    </View>
  );

  const renderButtons = () =>{
    return (
      isSelected ? (
        <View style={styles.notificationButtonContainer}>
          <Button
            label="close"
            withGradient={false}
            textStyle={{ color: 'black' }}
            style={styles.closeNotificationButton}
            onPress={() => setSelectedNotification('')}
          />
          <Button
            icon="arrowright"
            iconSize={25}
            iconColor="black"
            withGradient={false}
            style={styles.notificationButton}
            onPress={()=>handleNavigate(data.type)}
          />
        </View>
    ) : null)
  }

  return (
    <TouchableOpacity
      activeOpacity={btnOpacity}
      style={isSelected ? styles.bigCardContainer : styles.cardContainer}
      onPress={() => setSelectedNotification(data._id)}
    >
      <View style={[styles.notificationContainer, { flex: isSelected ? 0.65 : 1 }]}>
        {renderCardIcon()}
        {renderText()}
      </View>
      {renderButtons()}
    </TouchableOpacity>
  );
};

export default memo(NotificationCard);
