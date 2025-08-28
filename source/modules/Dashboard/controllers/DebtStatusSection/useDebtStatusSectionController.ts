import { View, Text } from 'react-native'
import React from 'react'
import { useGetDebtStatus } from '../../hooks';
import { useNavigation } from '@react-navigation/native';
import { DrawerNavigation } from '../../../../navigation';

const useDebtStatusSectionController = () => {
    const { debtStatus } = useGetDebtStatus();
    const navigation = useNavigation<DrawerNavigation>();

    const totalRemainingDebt = debtStatus?.summary?.totalRemainingDebt ?? null;
    const estimatedDebtFreeTime =
        debtStatus?.summary?.estimatedDebtFreeTime ?? '0 Months';
    const avalancheInterest =
        debtStatus?.summary?.methods?.avalanche?.totalInterestPaid ?? null;
    const snowballInterest =
        debtStatus?.summary?.methods?.snowball?.totalInterestPaid ?? null;

    const hasDebtData =
        totalRemainingDebt !== null &&
        avalancheInterest !== null &&
        snowballInterest !== null;

    return {
        hasDebtData,
        navigation,
        debtStatus,
        totalRemainingDebt,
        estimatedDebtFreeTime,
        avalancheInterest,
        snowballInterest
    }
}

export default useDebtStatusSectionController