import {View, Text} from 'react-native';
import React, {useCallback} from 'react';
import useApi from '../../../hooks/useApi';
import {NotificationGroup, NotificationsResponse} from '../types';
import useToast from '../../../hooks/useToast';
import {useFocusEffect} from '@react-navigation/native';

const useGetNotifications = () => {
    const [notifications, setNotifications] = React.useState<NotificationGroup[]>([]);

    const {loading: isNotificationsLoading, makeApiCall} = useApi({
        url: `/auth/notifications`,
        method: 'GET',
    });

    const {showToast} = useToast();

    const getNotifications = async () => {
        const {response, error} = await makeApiCall<undefined, NotificationsResponse>();

        //console.log("Notification list =>",response);
        
        if (response?.success) { 
            setNotifications (response.data) 
        }

        if (!response?.success && response?.message) {
            setNotifications([]);
        }

        if (error) {
            setNotifications([]);
        }
    };

    useFocusEffect(
        useCallback(() => {
            getNotifications();
        }, []),
    );

    return {  
        notifications, 
        getNotifications,
        isNotificationsLoading,
    };
};

export default useGetNotifications