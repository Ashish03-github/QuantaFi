import { View, Text } from 'react-native';
import React from 'react';
import { useNavigation } from '@react-navigation/native';
import { DrawerNavigation } from '../../../navigation';
import { useGetRecentExpenses } from '../hooks';

const useRecentExpensesSectionController = () => {
    const navigation = useNavigation<DrawerNavigation>();
    const { recentExpenses } = useGetRecentExpenses();
    return { navigation, recentExpenses };
};

export default useRecentExpensesSectionController;
