import React from 'react';
import {View, Text} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {Content, Dropdown} from '../../../components/common';
import {DrawerNavigation} from '../../../navigation';
import {usePaymentHistory} from '../hooks/usePaymentHistory';
import {PaymentHistoryChart} from '../components';
import {useDebtStyle} from '../components';
import {useTheme} from '../../../hooks';
import {formatCurrency} from '../../../utils/formattedText';
import {scale} from '../../../theme/scale';
import {TimeRange} from '../utils/paymentHistoryTransformer';
import {DropdownIcon} from '../../../../assets/icons';

const PaymentHistory = () => {
  const navigation = useNavigation<DrawerNavigation>();
  const {Colors, Fonts, Layout} = useTheme();
  const {styles} = useDebtStyle();

  const {
    transformedData,
    paymentDetails,
    labels,
    timeRange,
    setTimeRange,
    selectDataPoint,
    isLoading,
  } = usePaymentHistory('12months');

  const timeRangeOptions = [
    {label: 'Last 3 Months', value: '3months'},
    {label: 'Last 6 Months', value: '6months'},
    {label: 'Last 12 Months', value: '12months'},
    {label: 'Last 2 Years', value: '2years'},
    {label: 'Last 5 Years', value: '5years'},
  ];

  return (
    <Content
      onBackPress={() => {
        navigation.goBack();
      }}
      headerText="Payment History"
      bottomButtonLabel="Continue"
      bottomButtonOnPress={() => {
        navigation.goBack();
      }}>
      <View style={styles.paymentHistoryContainer}>
        <View style={styles.paymentHistoryHeader}>
          <View style={{flex: 1}} />
          <View style={{flex: 0, minWidth: scale(140)}}>
            <Dropdown
              value={timeRange}
              data={timeRangeOptions}
              placeholder="Select Period"
              dropDownStyle={{width: scale(130)}}
              style={styles.selectDropdownForMonth}
              selectedTextStyle={styles.selectedTextStyle}
              containerStyle={styles.paymentHistoryDropdown}
              placeholderTextStyle={styles.placeholderTextStyle}
              onChange={item => setTimeRange(item.value as TimeRange)}
              renderRightIcon={() => (
                <DropdownIcon width={10} height={10} color={Colors.white} />
              )}
            />
          </View>
        </View>

        {isLoading ? (
          <View
            style={{
              height: scale(200),
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <Text style={{color: Colors.white}}>Loading chart data...</Text>
          </View>
        ) : (
          <PaymentHistoryChart
            labels={labels}
            data={transformedData}
            onDataPointSelect={selectDataPoint}
          />
        )}

        {paymentDetails && (
          <View style={styles.paymentDetailsContainer}>
            <Text style={styles.paymentDetailsTitle}>Payment Details</Text>
            <View
              style={[
                styles.paymentDetailsRow,
                {borderBottomWidth: 0.5, borderColor: Colors.backgroundColor},
              ]}>
              <Text style={styles.paymentDetailsLabel}>Principal</Text>
              <Text style={styles.paymentDetailsValue}>
                {formatCurrency(paymentDetails.principal)}
              </Text>
            </View>
            <View style={styles.paymentDetailsRow}>
              <Text style={styles.paymentDetailsLabel}>Interest</Text>
              <Text style={styles.paymentDetailsValue}>
                {formatCurrency(paymentDetails.interest)}
              </Text>
            </View>
          </View>
        )}
      </View>
    </Content>
  );
};

export default PaymentHistory;
