import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import useDashboardStyle from './useDashboardStyle'
import { formatDate } from '../Bills/config'
import { btnOpacity } from '../../../theme/variables'
import { EditIcon } from '../../../../assets/icons'
import { useTheme } from '../../../hooks'

const UpcomingBillSection = () => {

    const { styles } = useDashboardStyle()
    const {  Colors } = useTheme()
    return (
        <View style={styles.upcomingBillSectionContainer}>
            <View style={{flexDirection:"row",justifyContent:"space-between"}}>
                <Text style={styles.sectionHeadingText}>Upcoming Bills</Text>
                <Text style={styles.sectionHeadingUnderlineText}>View All Bills</Text>
            </View>

            <View style={styles.billItemContainer}>
                <View style={styles.billHeadingContainer}>
                    <Text style={styles.billHeadingText}>Electricity Bill </Text>

                    <View style={{flexDirection: 'row'}}>
                    <Text style={styles.billTypeText}> Utilities </Text>
                    <Text style={styles.billTypeText}> Credit Card </Text>
                    </View>
                </View>

                <View style={styles.billDetailsTextContainer}>
                    <View style={{flex: 0.8}}>
                    <Text ellipsizeMode="tail" style={styles.billDetailsText}>
                        This is a dummy note used to fill the space. Nemo 
                        enim ipsam voluptatem quia voluptas sit.
                    </Text>
                    </View>
                    <View style={{flex: 0.2}} />
                </View>

                <View style={styles.billPriceContainer}>
                    <View style={styles.priceAndDueDateContainer}>
                    <Text style={styles.priceText}>
                        {'$'}
                        150{' '}
                        <Text style={{fontSize: 8, color: Colors.primaryColor}}>
                        Monthly
                        </Text>
                    </Text>
                    <Text style={styles.dateText}>
                        Due date: {formatDate(new Date().toLocaleString())}
                    </Text>
                    </View>
                    <View style={styles.editAndMarkAsPaidContainer}>
                    <TouchableOpacity
                        activeOpacity={btnOpacity}
                        // onPress={() => navigateToUpdateBills(item)}
                        // onPress={onEditPress}
                        style={styles.editIconButton}>
                        <EditIcon />
                    </TouchableOpacity>

                    <TouchableOpacity
                        activeOpacity={btnOpacity}
                        // onPress={() => updatePaymentStatus(item)}
                        // onPress={onMarkPaidPress}
                        style={[styles.editIconButton, {backgroundColor: Colors.green}]}>
                        <Text style={styles.markAsPaidText}>Mark as paid</Text>
                    </TouchableOpacity>
                    </View>
                </View>
            </View>
        </View>
    )
}

export default UpcomingBillSection