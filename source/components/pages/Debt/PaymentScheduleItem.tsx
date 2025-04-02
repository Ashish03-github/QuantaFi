import { View, Text } from 'react-native'
import React from 'react'
import useDebtStyle from './useDebtStyle'
import { PaymentSchedule } from '../../../hooks/index.type'


interface IPaymentScheduleItem{
    item:PaymentSchedule
}
const PaymentScheduleItem = ({
    item
}:IPaymentScheduleItem) => {
    const { styles } = useDebtStyle()
  return (
    <View style={styles.headingContainer}>
        <View style={styles.monthHeadingContainer}>
            <Text style={styles.paymentSheduleTextName}>{item.debtName}</Text>
        </View>
        <View style={styles.principleAndInterestContainer}>
            <View style={styles.principleContainer}>
            {/* <Text style={styles.paymentSheduleText}>$ {item.principal || "40.00"}</Text> */}
            <Text style={styles.paymentSheduleText}>$ {"40.00"}</Text>
            </View>
            <View style={styles.principleContainer}>
            {/* <Text style={styles.paymentSheduleText}>$ {item.interest || "40.00"}</Text> */}
            <Text style={styles.paymentSheduleText}>$ {"98.00"}</Text>
            </View>
        </View>
    </View>
  )
}

export default PaymentScheduleItem