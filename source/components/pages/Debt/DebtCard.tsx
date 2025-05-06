import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import useDebtStyle from './useDebtStyle'
import { EditIcon } from '../../../../assets/icons'
import { btnOpacity } from '../../../theme/variables'
import { useTheme } from '../../../hooks'
import { Debt } from '../../../hooks/index.type'
import { useNavigation } from '@react-navigation/native'
import { DrawerNavigation } from '../../../navigation'

interface DebtCardProps {
    item:Debt,
}

const DebtCard = ({
    item
}:DebtCardProps) => {
    const { styles } = useDebtStyle()
    const { Colors } = useTheme()

    const navigation = useNavigation<DrawerNavigation>()
    const navigateToAddDebt = (debt: Debt) => {
        navigation.navigate('AddDebt',{id:debt._id})
    }

    return (
        <View style={styles.debtItemContainer}>
            <View style={styles.billHeadingContainer}>
                <Text style={styles.billHeadingText}>{item.name} </Text>
                <View style={{flexDirection: 'row'}}>
                    <Text style={styles.billTypeText}>@{item.interestRate}.00% </Text>
                    <Text style={styles.billTypeText}>Due date: {item.dueDate.split("T")[0]} </Text>
                </View>
            </View>

            <View style={styles.billDetailsTextContainer}>
                <View style={{flex: 0.8}}>
                <Text ellipsizeMode="tail" style={styles.billDetailsText}>
                    Minimum Payment
                </Text>
                </View>
                <View style={{flex: 0.2}} />
            </View>

            <View style={styles.billPriceContainer}>
                <View style={styles.priceAndDueDateContainer}>
                <Text style={styles.priceText}>
                    {'$'} {item.minimumPayment}
                </Text>
                </View>
                <View style={styles.editAndMarkAsPaidContainer}>
                <TouchableOpacity
                    activeOpacity={btnOpacity}
                    onPress={() => navigateToAddDebt(item)}
                    style={styles.editIconButton}>
                    <EditIcon />
                </TouchableOpacity>

                <TouchableOpacity
                    activeOpacity={btnOpacity}
                    // onPress={() => updatePaymentStatus(item)}
                    // onPress={updateUsersPaymentStatus}
                    style={[styles.editIconButton, {backgroundColor: Colors.green}]}>
                    <Text style={styles.markAsPaidText}>Mark as paid</Text>
                </TouchableOpacity>
                </View>
            </View>
        </View>
    )
}

export default DebtCard