import { View, Text, FlatList } from 'react-native';
import React, { useCallback } from 'react';
import { Content } from '../components/common';
import { NotificationCard, SkeletonList, useNotificationStyle } from '../components/pages/Notification';
import { scale } from '../theme/scale';
import { useGetNotifications } from '../hooks';
import { SCREEN_HEIGHT } from '../theme/layout';
import { useNavigation } from '@react-navigation/native';

const NotificationScreen = () => {
  const { styles } = useNotificationStyle();
  const navigation = useNavigation()
  const { notifications, isNotificationsLoading, getNotifications } = useGetNotifications();


  React.useEffect(()=>{
    getNotifications()
  },[navigation])


  return (
    <Content headerText="Notifications">
      <View style={{ height: SCREEN_HEIGHT - 194 }}>
        {
          !isNotificationsLoading && notifications?.length > 0 ? (
            <FlatList
              data={notifications}
              showsVerticalScrollIndicator={false}
              keyExtractor={(_, index) => index.toString()}
              renderItem={({ item }) => (
                <View style={{ marginTop: scale(10) }}>
                  <Text style={styles.cardDateText}>{item.date}</Text>
                  {item.notifications.map((notification) => (
                    <NotificationCard key={notification._id} data={notification} />
                  ))}
                </View>
              )}
            />
          ) : !isNotificationsLoading && notifications?.length === 0 ? (
            <View style={styles.noNotificationContainer}>
              <Text style={styles.noNotificationText}>No notification available.</Text>
            </View>
          ) : (
            <SkeletonList />
          )
        }
      </View>
    </Content>
  );
};

export default NotificationScreen;
