import { View, Text } from 'react-native'
import React from 'react'
import useDashboardStyle from './useDashboardStyle'
import { scale } from '../../../theme/scale'
import { CustomizableSkeleton } from '../../common'
import { LoaderProps } from '../../../screens/DebtManagement'

const DebtStatusSection = () => {

    const { styles } = useDashboardStyle()

    const LoaderOrContent = ({loading, skeletonStyle, children}:LoaderProps) =>{
        return  loading ? <CustomizableSkeleton card={1} style={skeletonStyle} /> : children
    }
    return (
        <View style={styles.debtSectionContainer}>
            <View style={{flexDirection:"row",justifyContent:"space-between"}}>
                <Text style={styles.sectionHeadingText}>Debt status</Text>
                <Text style={styles.sectionHeadingUnderlineText}>View All Loans</Text>
            </View>

            <View>
                <Text style={styles.remainingDebtHeadingText}>Total remaining debt</Text>
                <Text style={styles.remainingDebtAmountText}>$15,219.00</Text>
                <LoaderOrContent 
                    loading={false } 
                    skeletonStyle={styles.estimatedTimeTextSkeleton}
                >
                    <Text style={styles.estimatedTimeText}>
                        Estimated time to become debt-free is 
                        <Text style={styles.monthAndSavedAmountText}> 2 Months</Text>
                    </Text>
                </LoaderOrContent>
            </View>

            <View style={styles.remainingDebtAndInterestContainer}>
                <LoaderOrContent 
                    loading={false} 
                    skeletonStyle={styles.remainingDebtAndInterestItem} 
                >
                    <View style={styles.remainingDebtAndInterestItem}>
                        <Text style={styles.remainingDebtText}>Total interest to be paid</Text>
                        <Text style={styles.remainingDebtText}>(Avalanche Method)</Text>
                        <Text style={styles.remainingAmountText}>$8,730.00</Text>
                    </View>
                </LoaderOrContent>

                <LoaderOrContent 
                    loading={false } 
                    skeletonStyle={styles.remainingDebtAndInterestItem}
                >
                    <View style={styles.remainingDebtAndInterestItem}>
                        <Text style={styles.remainingDebtText}>Total interest to be paid</Text>
                        <Text style={styles.remainingDebtText}>(Snowball Method)</Text>
                        <Text style={styles.remainingAmountText}>$6,190.00</Text>
                    </View>
                </LoaderOrContent>
            </View>
        </View>
    )
}

export default DebtStatusSection