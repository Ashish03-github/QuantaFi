import { View, Text, StyleProp, ViewStyle } from 'react-native'
import React from 'react'
import useDebtStyle from './useDebtStyle';
import { useGetActiveDebt, useGetDebtSummary, useGetPaymentSchedule } from '../../../hooks';
import { CustomizableSkeleton } from '../../common';
import { scale } from '../../../theme/scale';
import DebtSummarySkeleton from './DebtSummarySkeleton';


interface LoaderProps{
    loading: boolean,
    skeletonStyle?: StyleProp<ViewStyle>,
    children?: React.ReactNode
}
const DebtSummary = () => {

    const {  styles } = useDebtStyle()

    // hooks
    const { isDebtSummaryLoading,summary } = useGetDebtSummary()
    const { isActiveDebtLoading } = useGetActiveDebt()
    const {isPaymentScheduleLoading} = useGetPaymentSchedule()

    // Loader
    const LoaderOrContent = ({loading, skeletonStyle, children}:LoaderProps) =>{
        return  loading ? <CustomizableSkeleton card={1} style={skeletonStyle} /> : children
    }

    return (
        <View style={styles.remainingDebtAndInterestItemContainer}>
            <View style={styles.remainingDebtAndInterestContainer}>
                <LoaderOrContent 
                    loading={isActiveDebtLoading || isDebtSummaryLoading || isPaymentScheduleLoading } 
                    skeletonStyle={styles.remainingDebtAndInterestItem} 
                >
                    <View style={styles.remainingDebtAndInterestItem}>
                        <Text style={styles.remainingDebtText}>Total remaining debt</Text>
                        <Text style={styles.remainingAmountText}>{summary?.totalRemainingDebt}</Text>
                    </View>
                </LoaderOrContent>

                <LoaderOrContent 
                    loading={isActiveDebtLoading || isDebtSummaryLoading || isPaymentScheduleLoading } 
                    skeletonStyle={styles.remainingDebtAndInterestItem}
                >
                    <View style={styles.remainingDebtAndInterestItem}>
                        <Text style={styles.remainingDebtText}>Total interest to be paid</Text>
                        <Text style={styles.remainingAmountText}>{summary?.totalRemainingDebt}</Text>
                    </View>
                </LoaderOrContent>
            </View>

            <LoaderOrContent 
                loading={isActiveDebtLoading || isDebtSummaryLoading || isPaymentScheduleLoading } 
                skeletonStyle={styles.estimatedTimeTextSkeleton}
            >
                <Text style={styles.estimatedTimeText}>
                    Estimated time to become debt-free is 
                    <Text style={styles.monthAndSavedAmountText}> {summary?.estimatedDebtFreeTime}</Text>
                </Text>
            </LoaderOrContent>

            <LoaderOrContent 
                loading={isActiveDebtLoading || isDebtSummaryLoading || isPaymentScheduleLoading } 
                skeletonStyle={styles.savedInterestTextSkeleton}
            >
                <Text style={styles.savedInterestText}>
                    Total Interest Saved 
                    <Text style={styles.monthAndSavedAmountText}> {summary?.totalInterestSaved}</Text>
                </Text>
            </LoaderOrContent>
        </View>
    )
}

export default DebtSummary