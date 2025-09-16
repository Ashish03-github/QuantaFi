import React, {useEffect, useCallback} from 'react';
import {View, Text, FlatList, TouchableOpacity} from 'react-native';
import {scale} from '../../../theme/scale';
import {BannerAdComponent, Content} from '../../../components/common';
import {SkeletonList, NotificationCard, useNotificationStyle} from '../index';
import {NotificationGroup} from '../types';
import CrashReporter from '../../../utils/Crashlytics/CrashReporter';
import adUnits from '../../../utils/bannerAdsId';
import {useNotificationController} from '../controllers';

const NotificationScreen = () => {
  const {styles} = useNotificationStyle();
  const {
    notifications,
    selectedNotification,
    isNotificationsLoading,
    setSelectedNotification,
  } = useNotificationController();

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
      <BannerAdComponent adUnitId={adUnits.notificationBanner} />
    </Content>
  );
};

export default NotificationScreen;
