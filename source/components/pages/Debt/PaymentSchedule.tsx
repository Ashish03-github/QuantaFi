import {View, Text, FlatList} from 'react-native';
import React from 'react';
import useDebtStyle from './useDebtStyle';
import {scale} from '../../../theme/scale';
import {
  useGetActiveDebt,
  useGetDebtComparision,
  useGetPaymentSchedule,
} from '../../../hooks';
import PaymentScheduleItem from './PaymentScheduleItem';
import {CustomizableSkeleton} from '../../common';
import CrashReporter from '../../../utils/Crashlytics/CrashReporter';

interface IPaymentSchedule {
  loading: boolean;
}
const PaymentSchedule = ({loading}: IPaymentSchedule) => {
  const {styles} = useDebtStyle();
  const {activeDebt, getActiveDebts} = useGetActiveDebt();
  const {schedules} = useGetPaymentSchedule();

  React.useEffect(() => {
    CrashReporter.logEvent('Opened PaymentSchedule component', {
      activeDebt,
      schedules,
    });
    getActiveDebts();
  }, [loading]);

  if (loading) {
    return (
      <View style={{height: scale(140), marginTop: scale(10)}}>
        <CustomizableSkeleton
          testID="skeleton-loader"
          card={1}
          cardHeight={140}
        />
      </View>
    );
  }

  return (
    <>
      {schedules?.length > 0 && activeDebt.length > 0 ? (
        <View style={{marginBottom: scale(20)}}>
          <Text testID="monthly-heading" style={styles.monthlyHeadingText}>
            Monthly Payment Schedule
          </Text>

          <View testID="payment-schedule-table" style={styles.headingContainer}>
            <View style={styles.monthHeadingContainer}>
              <Text style={styles.tableHeadingText}>Month</Text>
            </View>
            <View style={styles.principleAndInterestContainer}>
              <View style={styles.principleContainer}>
                <Text style={styles.tableHeadingText}>Principal</Text>
              </View>
              <View style={styles.principleContainer}>
                <Text style={styles.tableHeadingText}>Interest</Text>
              </View>
            </View>
          </View>
          {schedules.map((item, index) => (
            <PaymentScheduleItem key={index} item={item} />
          ))}
        </View>
      ) : null}
    </>
  );
};

export default PaymentSchedule;
