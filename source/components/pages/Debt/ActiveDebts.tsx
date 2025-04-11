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
    const navigation = useNavigation()

    //hooks
    const { activeDebt, isActiveDebtLoading,getActiveDebts } = useGetActiveDebt();
    const { isDebtComparisionLoading } = useGetDebtComparision()
    const {isPaymentScheduleLoading} = useGetPaymentSchedule()


    if(
        isActiveDebtLoading
    ) {
        return (
            <View style={{ height: scale(310) }}>
                <CustomizableSkeleton card={3} cardHeight={90} style={{ marginTop: scale(12) }} />
            </View>
        );
    }

    // const LoaderOrContent = ({ loading, skeletonStyle, children, card}:LoaderProps) =>{
    //     return loading ? <CustomizableSkeleton card={card} style={skeletonStyle} /> : children;
    // }

    return (
        <View style={{height:scale(310)}}>
            { activeDebt?.length > 0 ? (
                <FlatList
                    data={activeDebt}
                    keyExtractor={(item) => item._id}
                    showsVerticalScrollIndicator={false}
                    nestedScrollEnabled={true}
                    renderItem={({ item }) => <DebtCard item={item} />}
                />
                // <>
                //     {
                //         activeDebt?.map((item) =><DebtCard item={item} />)
                //     }
                // </>
                
            ) : (
                <View style={styles.noItemFountContainer}>
                    <Text style={styles.messageText}>Not Found</Text>
                </View>
            )}
        </View>
    );
};

export default ActiveDebts;
