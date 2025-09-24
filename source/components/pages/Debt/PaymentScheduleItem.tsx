import {View, Text} from 'react-native';
import React from 'react';
import useDebtStyle from './useDebtStyle';
import {PaymentSchedule} from '../../../hooks/index.type';
import {formatCurrency} from '../../../utils/formattedText';
import CrashReporter from '../../../utils/Crashlytics/CrashReporter';

interface IPaymentScheduleItem {
  item: PaymentSchedule;
}
const PaymentScheduleItem = ({item}: IPaymentScheduleItem) => {
  const {styles} = useDebtStyle();
  React.useEffect(() => {
    CrashReporter.logEvent('Opened PaymentScheduleItem component', {
      item: item,
    });
  }, []);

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
