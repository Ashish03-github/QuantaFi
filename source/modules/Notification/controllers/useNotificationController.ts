import { View, Text } from 'react-native';
import React, { useEffect } from 'react';
import CrashReporter from '../../../utils/crashlytics/CrashReporter';
import { useNotificationStore } from '../../../zustang/store/useNotificationStore';
import { RouteProp, useNavigation, useNavigationState, useRoute } from '@react-navigation/native';
import { useGetNotifications } from '../hooks';

const useNotificationController = () => {
    const navigation = useNavigation();
    const route: RouteProp<{ params: { fromNotification: boolean } }, 'params'> =
        useRoute();
    const { notifications, isNotificationsLoading, getNotifications } =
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


    return {
        isNotificationsLoading,
        notifications,
        selectedNotification,
        setSelectedNotification,
    };
};

export default useNotificationController;
