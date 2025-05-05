import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import useDashboardStyle from './useDashboardStyle'
import { useGetNextUpcomingBills, useTheme } from '../../../hooks'
import { formatDate } from '../Bills/config'
import { CustomizableSkeleton } from '../../common'
import { scale } from '../../../theme/scale'
import { useNavigation } from '@react-navigation/native'
import { DrawerNavigation } from '../../../navigation'
import { formatCurrency } from '../../../utils/formattedText'

interface IUpcomingBillSection {
    loading:boolean
}

const UpcomingBillSection:React.FC<IUpcomingBillSection> = ({
    loading
}) => {

    const {  Colors } = useTheme()
    const { styles } = useDashboardStyle()
    const navigation = useNavigation<DrawerNavigation>()
    const { comingBill } = useGetNextUpcomingBills()

    return (
        <View style={styles.upcomingBillSectionContainer}>
            <View style={{flexDirection:"row",justifyContent:"space-between"}}>
                <Text style={styles.sectionHeadingText}>Upcoming Bills</Text>
                <Text onPress={()=>navigation.navigate("Bills")} style={styles.sectionHeadingUnderlineText}>View All Bills</Text>
            </View>

            { !loading ? (
                <View style={styles.billItemContainer}>
                    <View style={styles.billHeadingContainer}>
                        <Text style={styles.billHeadingText}>{comingBill?.name} </Text>

                        <View style={{flexDirection: 'row'}}>
                        <Text style={styles.billTypeText}> {comingBill?.category} </Text>
                        <Text style={styles.billTypeText}> {comingBill?.paymentMethod} </Text>
                        </View>
                    </View>

                    <View style={styles.billDetailsTextContainer}>
                        <View style={{flex: 0.8}}>
                            <Text ellipsizeMode="tail" style={styles.billDetailsText}>
                                {comingBill?.notes}
                            </Text>
                        </View>
                        <View style={{flex: 0.2}} />
                    </View>

                    <View style={styles.billPriceContainer}>
                        <View style={styles.priceAndDueDateContainer}>
                        <Text style={styles.priceText}>
                            {formatCurrency(comingBill?.amount)}{' '}
                            <Text style={{fontSize: 8, color: Colors.primaryColor}}>
                            {comingBill?.recurrence}
                            </Text>
                        </Text>
                        <Text style={styles.dateText}>
                            Due date: {formatDate(comingBill?.dueDate)}
                        </Text>
                        </View>
                        {/* <View style={styles.editAndMarkAsPaidContainer}>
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
                        </View> */}
                    </View>
                </View>
            ) : (
                <CustomizableSkeleton card={1} cardHeight={118} style={{marginTop:scale(10)}} />
            )}
        </View>
    )
}

export default UpcomingBillSection