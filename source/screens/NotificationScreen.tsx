import React, { useEffect, useCallback } from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';

import { scale, verticalScale } from '../theme/scale';
import { SCREEN_HEIGHT } from '../theme/layout';
import { Content } from '../components/common';
import { SkeletonList } from '../components/pages/Notification';
import { useGetNotifications } from '../hooks';
import { useNotificationStyle } from '../components/pages/Notification';
import { NotificationCard } from '../components/pages/Notification';
import { NotificationGroup } from '../hooks/index.type';

const NotificationScreen = () => {
  const { styles } = useNotificationStyle();
  const navigation = useNavigation();
  const { notifications, isNotificationsLoading, getNotifications } = useGetNotifications();
  //console.log("Notifications =>",notifications);
  const [selectedNotification,setSelectedNotification] = React.useState<string>('')
  
  React.useEffect(() => {
    getNotifications();
  }, [navigation]);
  
  const renderNotificationGroup = useCallback(({ item }:{item:NotificationGroup}) => (
    <TouchableOpacity style={{ marginTop: scale(10) }}>
      <Text style={styles.cardDateText}>{item.date}</Text>
      {item.notifications.map((notification) => (
        <NotificationCard 
          data={notification} 
          key={notification._id} 
          selectedNotification={selectedNotification} 
          setSelectedNotification={setSelectedNotification} 
        />
      ))}
    </TouchableOpacity>
  ), [styles]);

  if (isNotificationsLoading) return (
    <Content headerText="Notifications">
      <View style={{ height: SCREEN_HEIGHT - verticalScale(194) }}>
        <SkeletonList />
      </View>
    </Content>
  );

  if (!notifications?.length) return (
    <Content headerText="Notifications">
      <View style={styles.noNotificationContainer}>
        <Text style={styles.noNotificationText}>No notification available.</Text>
      </View>
    </Content>
  );

  return (
    <Content headerText="Notifications">
      <View style={{ height: SCREEN_HEIGHT - verticalScale(195) }}>
        <FlatList
          data={notifications}
          showsVerticalScrollIndicator={false}
          renderItem={renderNotificationGroup}
          keyExtractor={(_, index) => index.toString()}
        />
      </View>
    </Content>
  );
};

export default NotificationScreen;
