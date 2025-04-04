import { View, Text, FlatList } from 'react-native'
import React from 'react'
import useDebtStyle from './useDebtStyle'
import { scale } from '../../../theme/scale'
import { useGetActiveDebt, useGetDebtSummary, useGetPaymentSchedule } from '../../../hooks'
import PaymentScheduleItem from './PaymentScheduleItem'
import { CustomizableSkeleton } from '../../common'

const PaymentSchedule = () => {

    const { styles } = useDebtStyle()
    // hooks
    const { isDebtSummaryLoading,summary } = useGetDebtSummary()
    const { isActiveDebtLoading } = useGetActiveDebt()
    const {isPaymentScheduleLoading,schedules} = useGetPaymentSchedule()

    if(
        isDebtSummaryLoading ||
        isActiveDebtLoading || 
        isPaymentScheduleLoading
        // false
    ) {
        return (
            <View style={{ height: scale(140),marginTop:scale(10) }}>
                <CustomizableSkeleton card={1} cardHeight={140} />
            </View>
        );
    }

    return (
        <View style={{height:scale(160)}}>
            <Text style={styles.monthlyHeadingText}>Monthly Payment Schedule</Text>

            <FlatList
                data={schedules}
                showsVerticalScrollIndicator={false}
                ListHeaderComponent={
                    <View style={styles.headingContainer}>
                    <View style={styles.monthHeadingContainer}>
                        <Text style={styles.tableHeadingText}>Month</Text>
                    </View>
                    <View style={styles.principleAndInterestContainer}>
                        <View style={styles.principleContainer}>
                        <Text style={styles.tableHeadingText}>Principal</Text>
                        </View>
                        <View style={styles.principleContainer}>
                        <Text style={styles.tableHeadingText}>Interest</Text>
                        </View>
                    </View>
                    </View>
                }
                renderItem={({item})=>(<PaymentScheduleItem item={item} />)}
            />
        </View>
    )
}

export default PaymentSchedule