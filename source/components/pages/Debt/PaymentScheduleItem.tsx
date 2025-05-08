import {View, Text} from 'react-native';
import React from 'react';
import useDebtStyle from './useDebtStyle';
import {PaymentSchedule} from '../../../hooks/index.type';
import {formatCurrency} from '../../../utils/formattedText';

interface IPaymentScheduleItem {
  item: PaymentSchedule;
}
const PaymentScheduleItem = ({item}: IPaymentScheduleItem) => {
  const {styles} = useDebtStyle();
  return (
    <View style={styles.headingContainer}>
      <View style={styles.monthHeadingContainer}>
        <Text style={styles.paymentSheduleTextName}>{item.debtName}</Text>
      </View>
      <View style={styles.principleAndInterestContainer}>
        <View style={styles.principleContainer}>
          <Text style={styles.paymentSheduleText}>
            {formatCurrency(item.principal.replace('$', ''))}
          </Text>
        </View>
        <View style={styles.principleContainer}>
          <Text style={styles.paymentSheduleText}>
            {formatCurrency(item.interest.replace('$', ''))}
          </Text>
        </View>
      </View>
    </View>
  );
};

export default PaymentScheduleItem;
