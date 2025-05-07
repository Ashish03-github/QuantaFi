import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import useDebtStyle from './useDebtStyle'
import { EditIcon } from '../../../../assets/icons'
import { btnOpacity } from '../../../theme/variables'
import { useTheme, useToast } from '../../../hooks'
import { Debt } from '../../../hooks/index.type'
import { useNavigation } from '@react-navigation/native'
import { DrawerNavigation } from '../../../navigation'
import { formatCurrency } from '../../../utils/formattedText'

interface DebtCardProps {
    item:Debt,
    onMarkPaidPress?: () => void;
}

const DebtCard = ({
    item,
    onMarkPaidPress
}:DebtCardProps) => {


    const { Colors } = useTheme()
    const { styles } = useDebtStyle()
    const { showToast } = useToast()

    const navigation = useNavigation<DrawerNavigation>()
    const navigateToAddDebt = (debt: Debt) => {
        navigation.navigate('AddDebt',{id:debt._id})
    }

    let paymentStatus = item.status === "pending" ? "Mark as Paid" : item.status
    const showAlert = () =>{
      showToast("error",`${item.name} bill is already paid.`)
    }

    return (
        <View style={styles.debtItemContainer}>
            <View style={styles.billHeadingContainer}>
                <Text style={styles.billHeadingText}>{item.name} </Text>
                <View style={{flexDirection: 'row'}}>
                    <Text style={styles.billTypeText}>@{item.interestRate.toFixed(2)} %</Text>
                    <Text style={styles.billTypeText}>
                        Due date: {item.dueDate.split("T")[0].split("-").reverse().join("-")} 
                    </Text>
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
                    {formatCurrency(item.minimumPayment)}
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
                    disabled = {item.status === "pending" ? false : true}
                    onPress={item.status === "pending" ? onMarkPaidPress : showAlert}
                    style={[styles.editIconButton, {backgroundColor: Colors.green}]}>
                    <Text style={styles.markAsPaidText}>{paymentStatus}</Text>
                </TouchableOpacity>
                </View>
            </View>
        </View>
    )
}

export default DebtCard