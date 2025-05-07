import { View, Text, FlatList } from 'react-native';
import React from 'react';
import { scale } from '../../../theme/scale';
import { useGetActiveDebt, useGetDebtComparision, useGetPaymentSchedule } from '../../../hooks';
import DebtCard from './DebtCard';
import { CustomizableSkeleton } from '../../common';
import useDebtStyle from './useDebtStyle';
import { LoaderProps } from '../../../screens/DebtManagement';
import { useFocusEffect, useNavigation } from '@react-navigation/native';

const ActiveDebts = () => {

    const {  styles } = useDebtStyle()

    //hooks
    const { activeDebt, isActiveDebtLoading, getActiveDebts } = useGetActiveDebt();

    if(isActiveDebtLoading) {
        return (
            <View style={[!isActiveDebtLoading && activeDebt?.length === 0? {height:scale(220)} : { height: scale(310) }]}>
                <CustomizableSkeleton card={3} cardHeight={90} style={{ marginTop: scale(12) }} />
            </View>
        );
    }


    return (
        <View style={{marginBottom:scale(10)}}>
            { activeDebt?.length > 0 ? (
                <>
                    {
                        activeDebt?.map((item,index) =><DebtCard key={index} item={item} />)
                    }
                </>
                
            ) : !isActiveDebtLoading && activeDebt?.length === 0 ? (
                <View style={styles.noItemFountContainer}>
                    <Text style={styles.messageText}>No active debt found.</Text>
                </View>
            ) : null}
        </View>
    );
};

export default ActiveDebts;
