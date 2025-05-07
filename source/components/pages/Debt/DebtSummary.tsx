import { View, Text, StyleProp, ViewStyle } from 'react-native'
import React from 'react'
import useDebtStyle from './useDebtStyle';
import { useGetActiveDebt, useGetDebtComparision, useGetPaymentSchedule } from '../../../hooks';
import { CustomizableSkeleton } from '../../common';
import { scale } from '../../../theme/scale';
import DebtSummarySkeleton from './DebtSummarySkeleton';
import { DebtComparisonResponse, DebtMethodInfo } from '../../../hooks/index.type';


interface LoaderProps{
    loading: boolean,
    skeletonStyle?: StyleProp<ViewStyle>,
    children?: React.ReactNode
}

interface IDebtSummary {
    activeTab:"snowballMethod" | "avalancheMethod"
}
const DebtSummary = ({
    activeTab
}:IDebtSummary) => {

    const { styles } = useDebtStyle()
    const [data, setData] = React.useState<DebtMethodInfo>()

    // hooks
    const { isActiveDebtLoading } = useGetActiveDebt()
    const { isPaymentScheduleLoading } = useGetPaymentSchedule()
    const { isDebtComparisionLoading, comparisonData } = useGetDebtComparision()

    React.useEffect(() => {
        if (comparisonData) {
            setData(comparisonData[activeTab]);
        }
    }, [activeTab, comparisonData]);


    // Loader
    const LoaderOrContent = ({loading, skeletonStyle, children}:LoaderProps) =>{
        return  loading ? <CustomizableSkeleton card={1} style={skeletonStyle} /> : children
    }

    return (
        <>
           { data?.estimatedTimeToDebtFree && data.totalInterestPaid && data.totalInterestSaved ? 
            (
                <View style={styles.remainingDebtAndInterestItemContainer}>
                    <View style={styles.remainingDebtAndInterestContainer}>
                        <LoaderOrContent 
                            loading={isActiveDebtLoading || isPaymentScheduleLoading || isDebtComparisionLoading } 
                            skeletonStyle={styles.remainingDebtAndInterestItem} 
                        >
                            <View style={styles.remainingDebtAndInterestItem}>
                                <Text style={styles.remainingDebtText}>Total remaining debt</Text>
                                <Text style={styles.remainingAmountText}>{comparisonData?.totalRemainingDebt}</Text>
                            </View>
                        </LoaderOrContent>

                        <LoaderOrContent 
                            loading={isActiveDebtLoading || isPaymentScheduleLoading } 
                            skeletonStyle={styles.remainingDebtAndInterestItem}
                        >
                            <View style={styles.remainingDebtAndInterestItem}>
                                <Text style={styles.remainingDebtText}>Total interest to be paid</Text>
                                <Text style={styles.remainingAmountText}>{data?.totalInterestPaid}</Text>
                            </View>
                        </LoaderOrContent>
                    </View>

                    <LoaderOrContent 
                        loading={isActiveDebtLoading || isPaymentScheduleLoading } 
                        skeletonStyle={styles.estimatedTimeTextSkeleton}
                    >
                        <Text style={styles.estimatedTimeText}>
                            Estimated time to become debt-free is 
                            <Text style={styles.monthAndSavedAmountText}> {data?.estimatedTimeToDebtFree}</Text>
                        </Text>
                    </LoaderOrContent>

                    <LoaderOrContent 
                        loading={isActiveDebtLoading || isPaymentScheduleLoading} 
                        skeletonStyle={styles.savedInterestTextSkeleton}
                    >
                        <Text style={styles.savedInterestText}>
                            Total Interest Saved 
                            <Text style={styles.monthAndSavedAmountText}> {data?.totalInterestSaved}</Text>
                        </Text>
                    </LoaderOrContent>
                </View>
            ) : null
        }
        </>
        
    )
}

export default DebtSummary