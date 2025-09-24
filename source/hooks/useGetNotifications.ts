import {View, Text} from 'react-native';
import React, {useCallback} from 'react';
import useApi from './useApi';
import {IAllBillsRes, IBills, ICategoriesRes, NextUpcomingBill, NextUpcomingBillResponse, NotificationGroup, NotificationsResponse, UserProfile, UserProfileResponse} from './index.type';
import useToast from './useToast';
import {useFocusEffect} from '@react-navigation/native';
import { IfilterState } from '../screens/BillScreen';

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