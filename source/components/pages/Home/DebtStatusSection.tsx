import { View, Text } from 'react-native'
import React from 'react'
import useDashboardStyle from './useDashboardStyle'
import { scale } from '../../../theme/scale'
import { CustomizableSkeleton } from '../../common'
import { LoaderProps } from '../../../screens/DebtManagement'
import useGetDebtStatus from '../../../hooks/useGetDebtStatus'
import { useNavigation } from '@react-navigation/native'
import { DrawerNavigation } from '../../../navigation'
import { formatCurrency } from '../../../utils/formattedText'

interface IDebtStatusSection {
    loading:boolean
}

const DebtStatusSection:React.FC<IDebtStatusSection> = ({
    loading
}) => {

    const { styles } = useDashboardStyle()
    const { debtStatus } = useGetDebtStatus()
    
    const navigation = useNavigation<DrawerNavigation>()

    const LoaderOrContent = ({loading, skeletonStyle, children}:LoaderProps) =>{
        return  loading ? <CustomizableSkeleton card={1} style={skeletonStyle} /> : children
    }
    return (
        <View style={styles.debtSectionContainer}>
            <View style={{flexDirection:"row",justifyContent:"space-between"}}>
                <Text style={styles.sectionHeadingText}>Debt status</Text>
                <Text onPress={()=>navigation.navigate("Debt")} style={styles.sectionHeadingUnderlineText}>View All Loans</Text>
            </View>

            <View>
                <Text style={styles.remainingDebtHeadingText}>Total remaining debt</Text>
                <LoaderOrContent loading = { loading } skeletonStyle={styles.remainingAmountTextSkeleton}>
                    <Text style={styles.remainingDebtAmountText}>{formatCurrency(debtStatus?.summary.totalRemainingDebt)}</Text>
                </LoaderOrContent>
                <Text style={styles.estimatedTimeText}> Estimated time to become debt-free is 
                    <Text style={styles.monthAndSavedAmountText}> {debtStatus?.summary.estimatedDebtFreeTime}</Text>
                </Text>
            </View>

            <View style={styles.remainingDebtAndInterestContainer}>
                <LoaderOrContent loading={loading} skeletonStyle={styles.remainingDebtAndInterestItem}>
                    <View style={styles.remainingDebtAndInterestItem}>
                        <Text style={styles.remainingDebtText}>Total interest to be paid</Text>
                        <Text style={styles.remainingDebtText}>(Avalanche Method)</Text>
                        <Text style={styles.remainingAmountText}>{formatCurrency(debtStatus?.summary.methods.avalanche.totalInterestPaid)}</Text>
                    </View>
                </LoaderOrContent>

                <LoaderOrContent loading={ loading } skeletonStyle={styles.remainingDebtAndInterestItem} >
                    <View style={styles.remainingDebtAndInterestItem}>
                        <Text style={styles.remainingDebtText}>Total interest to be paid</Text>
                        <Text style={styles.remainingDebtText}>(Snowball Method)</Text>
                        <Text style={styles.remainingAmountText}>{formatCurrency(debtStatus?.summary.methods.snowball.totalInterestPaid)}</Text>
                    </View>
                </LoaderOrContent>
            </View>
        </View>
    )
}

export default DebtStatusSection