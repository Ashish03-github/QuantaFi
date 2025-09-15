import {View, Text} from 'react-native';
import React, {useCallback} from 'react';
import useApi from '../../../hooks/useApi';
import {IAllBillsRes, IBills, ICategoriesRes, UserProfile, UserProfileResponse} from '../../../hooks/index.type';
import useToast from '../../../hooks/useToast';
import {useFocusEffect} from '@react-navigation/native';
import { IfilterState } from '../../../screens/BillScreen';


const initialState = {
    _id: '',
    createdAt: '',
    email: '',
    firstName: '',
    lastName: '',
    phoneNumber: '',
    password: '',
    notificationMethods: []
}

const useGetProfileInfo = () => {
    const [profileInfo, setProfileInfo] = React.useState<UserProfile>();

    const {loading: isProfileLoading, makeApiCall} = useApi({
        url: `/auth/profile`,
        method: 'GET',
    });

    const {showToast} = useToast();

    const getProfileInfo = async () => {
        const {response, error} = await makeApiCall<UserProfile, UserProfileResponse>();

        if (response?.success) {
            setProfileInfo(response.userProfile);
        }

        if (!response?.success && response?.message) {
            setProfileInfo(undefined);
        }

        if (error) {
            setProfileInfo(undefined);
        }
    };

    useFocusEffect(
        useCallback(() => {
            getProfileInfo();
        }, []),
    );

    return {  
        profileInfo, 
        getProfileInfo, 
        isProfileLoading
    };
};

export default useGetProfileInfo;;
