import React, {useEffect, useCallback} from 'react';
import {View, Text, FlatList, TouchableOpacity} from 'react-native';
import {
  RouteProp,
  useNavigation,
  useNavigationState,
  useRoute,
} from '@react-navigation/native';

import {scale} from '../theme/scale';
import {BannerAdComponent, Content} from '../components/common';
import {SkeletonList} from '../components/pages/Notification';
import {useGetNotifications} from '../hooks';
import {useNotificationStyle} from '../components/pages/Notification';
import {NotificationCard} from '../components/pages/Notification';
import {NotificationGroup} from '../hooks/index.type';
import {useNotificationStore} from '../zustang/store/useNotificationStore';
import CrashReporter from '../utils/Crashlytics/CrashReporter';
import adUnits from '../utils/bannerAdsId';

const NotificationScreen = () => {
  const {styles} = useNotificationStyle();
  const navigation = useNavigation();
  const route: RouteProp<{params: {fromNotification: boolean}}, 'params'> =
    useRoute();
  const {notifications, isNotificationsLoading, getNotifications} =
    useGetNotifications();
  const [selectedNotification, setSelectedNotification] =
    React.useState<string>('');
  const clearUnread = useNotificationStore(s => s.clearUnread);
  const navigationRoutes = useNavigationState(state => state?.routes);

  useEffect(() => {
    try {
      getNotifications().then(() => {
        CrashReporter.logEvent('Fetched notifications', {
          count: notifications?.length || 0,
        });
      });
    } catch (error) {
      CrashReporter.reportScreenError('NotificationScreen', error, {
        reason: 'Fetching notifications failed',
      });
    }
  }, [navigation]);

  useEffect(() => {
    if (route.params?.fromNotification) {
      clearUnread();
      CrashReporter.logEvent('Cleared unread notifications', {
        triggeredBy: 'fromNotification',
      });
    }
  }, [route]);

  const renderNotificationGroup = useCallback(
    ({item}: {item: NotificationGroup}) => (
      <TouchableOpacity
        style={{marginTop: scale(10)}}
        onPress={() => {
          CrashReporter.logEvent('Opened notification group', {
            date: item.date,
            notifications: item.notifications.length,
          });
        }}>
        <Text style={styles.cardDateText}>{item.date}</Text>
        {item.notifications.map((notification, index) => (
          <NotificationCard
            data={notification}
            index={`notification-card-${index}`}
            key={notification._id}
            selectedNotification={selectedNotification}
            setSelectedNotification={setSelectedNotification}
          />
        ))}
      </TouchableOpacity>
    ),
    [styles, selectedNotification],
  );

  if (isNotificationsLoading) {
    CrashReporter.logEvent('Loading notifications');
    return (
      <Content headerText="Notifications">
        <View style={{flex: 1}}>
          <SkeletonList />
        </View>
      </Content>
    );
  }

  if (!notifications?.length) {
    CrashReporter.logEvent('No notifications found');
    return (
      <Content headerText="Notifications">
        <View style={styles.noNotificationContainer}>
          <Text style={styles.noNotificationText}>
            We couldn’t find any notifications.
          </Text>
        </View>
      </Content>
    );
  }

  return (
    <Content headerText="Notifications">
      <View style={{flex: 1}}>
        <BannerAdComponent adUnitId={adUnits.notificationBanner} />

        <FlatList
          data={notifications}
          showsVerticalScrollIndicator={false}
          renderItem={renderNotificationGroup}
          keyExtractor={(_, index) => index.toString()}
          onEndReached={() =>
            CrashReporter.logEvent('Reached end of notifications list')
          }
        />
      </View>
    </Content>
  );
};

export default NotificationScreen;
