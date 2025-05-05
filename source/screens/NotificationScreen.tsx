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
          !isNotificationsLoading ? (
            <FlatList
              data={notifications}
              showsVerticalScrollIndicator={false}
              keyExtractor={(_, index) => index.toString()}
              renderItem={({ item }) => (
                <View style={{ marginTop: scale(10) }}>
                  <Text style={styles.cardDateText}>{item.date}</Text>
                  {item.notifications.map((notification,i) => (
                    <NotificationCard key={i} data={notification} />
                  ))}
                </View>
              )}
            />
          ) : (
            <SkeletonList />
          )
        }
      </View>
    </Content>
  );
};

export default NotificationScreen;
