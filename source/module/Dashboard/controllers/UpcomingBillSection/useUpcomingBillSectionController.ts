import { View, Text } from 'react-native'
import React from 'react'
import { useGetNextUpcomingBills } from '../../hooks';
import { DrawerNavigation } from '../../../../navigation';
import { useNavigation } from '@react-navigation/native';

const useUpcomingBillSectionController = (loading: boolean) => {
    const { comingBill } = useGetNextUpcomingBills();
    const navigation = useNavigation<DrawerNavigation>();

    const hasBill = !loading && comingBill.length > 0;
    const notHaveBill = !loading && comingBill.length === 0;
    const bill = comingBill?.[0];

    return {
        comingBill,
        navigation,
        hasBill,
        notHaveBill,
        bill
    }
}

export default useUpcomingBillSectionController