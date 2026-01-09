import {View, Text, TouchableOpacity} from 'react-native';
import React from 'react';
import useDebtStyle from './useDebtStyle';
import {EditIcon} from '../../../../assets/icons';
import {btnOpacity} from '../../../theme/variables';
import {useTheme, useToast} from '../../../hooks';
import {Debt} from '../types';
import {useNavigation} from '@react-navigation/native';
import {DrawerNavigation} from '../../../navigation';
import {formatCurrency} from '../../../utils/formattedText';

interface DebtCardProps {
  item: Debt;
  onMarkPaidPress?: () => void;
}

const DebtCard = ({item, onMarkPaidPress}: DebtCardProps) => {
  const {Colors} = useTheme();
  const {styles} = useDebtStyle();
  const {showToast} = useToast();

  const navigation = useNavigation<DrawerNavigation>();
  const navigateToAddDebt = (debt: Debt) => {
    navigation.navigate('AddDebt', {id: debt._id});
  };

  const handleSimulatePayoff = (debt: Debt) => {
    navigation.navigate('PayoffSimulator', {debt});
  };

  let paymentStatus = item.status === 'pending' ? 'Mark as Paid' : item.status;
  const showAlert = () => {
    showToast('error', `${item.name} bill is already paid.`);
  };

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() => handleSimulatePayoff(item)}
      testID="debt-card"
      style={styles.debtItemContainer}>
      <View style={styles.billHeadingContainer}>
        <Text testID="debt-name" style={styles.billHeadingText}>
          {item.name}
        </Text>
        <View style={{flexDirection: 'row'}}>
          <Text testID="debt-interest" style={styles.billTypeText}>
            @{item.interestRate.toFixed(2)} %
          </Text>
          <Text testID="debt-due-date" style={styles.billTypeText}>
            Due date:{' '}
            {item.dueDate.split('T')[0].split('-').reverse().join('-')}
          </Text>
        </View>
      </View>

      <View style={styles.billDetailsTextContainer}>
        <View style={{flex: 0.8}}>
          <Text
            testID="debt-min-label"
            ellipsizeMode="tail"
            style={styles.billDetailsText}>
            Minimum Payment
          </Text>
        </View>
        <View style={{flex: 0.2}} />
      </View>

      <View style={styles.billPriceContainer}>
        <View style={styles.priceAndDueDateContainer}>
          <Text testID="debt-amount" style={styles.priceText}>
            {formatCurrency(item.minimumPayment)}
          </Text>
        </View>
        <View style={styles.editAndMarkAsPaidContainer}>
          <TouchableOpacity
            testID="edit-button"
            activeOpacity={btnOpacity}
            onPress={() => navigateToAddDebt(item)}
            style={styles.editIconButton}>
            <EditIcon width={16} height={16} />
          </TouchableOpacity>

          {/* <TouchableOpacity
            testID="simulate-payoff-button"
            activeOpacity={btnOpacity}
            onPress={() => handleSimulatePayoff(item)}
            style={[styles.editIconButton, {backgroundColor: Colors.primaryColor}]}>
            <Text testID="simulate-payoff-text" style={styles.markAsPaidText}>
              Simulate
            </Text>
          </TouchableOpacity> */}

          <TouchableOpacity
            testID="mark-as-paid-button"
            activeOpacity={btnOpacity}
            disabled={item.status !== 'pending'}
            onPress={item.status === 'pending' ? onMarkPaidPress : showAlert}
            style={[styles.editIconButton, {backgroundColor: Colors.green}]}>
            <Text testID="payment-status" style={styles.markAsPaidText}>
              {paymentStatus}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default DebtCard;
