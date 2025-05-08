import {
  View,
  Text,
  GestureResponderEvent,
  TouchableOpacity,
} from 'react-native';
import React from 'react';
import {useTheme, useToast} from '../../../hooks';
import useBillStyles from './useBillStyles';
import {IBills} from '../../../hooks/index.type';
import {formatDate} from './config';
import {EditIcon} from '../../../../assets/icons';
import {btnOpacity} from '../../../theme/variables';
import { formatCurrency } from '../../../utils/formattedText';

interface BillCardProps {
  item: IBills;
  onEditPress?: (event: GestureResponderEvent) => void;
  onMarkPaidPress?: () => void;
}

const BillCard = ({item, onEditPress, onMarkPaidPress}: BillCardProps) => {
  const { showToast } = useToast()
  const {Colors} = useTheme();
  const {styles} = useBillStyles();
  
  let paymentStatus = item.status === "Unpaid" ? "Mark as Paid" : item.status
  const showAlert = () =>{
    showToast("error",`${item.name} bill is already paid.`)
  }

  return (
    <View style={styles.billItemContainer}>
      <View style={styles.billHeadingContainer}>
        <Text style={styles.billHeadingText}>{item?.name} </Text>

        <View style={{flexDirection: 'row'}}>
          <Text style={styles.billTypeText}> {item?.category} </Text>
          <Text style={styles.billTypeText}> {item?.paymentMethod} </Text>
        </View>
      </View>

      <View style={styles.billDetailsTextContainer}>
        <View style={{flex: 0.8}}>
          <Text ellipsizeMode="tail" style={styles.billDetailsText}>
            {item?.notes}
          </Text>
        </View>
        <View style={{flex: 0.2}} />
      </View>

      <View style={styles.billPriceContainer}>
        <View style={styles.priceAndDueDateContainer}>
          <Text style={styles.priceText}>
            {formatCurrency(item?.amount)}{' '}
            <Text style={{fontSize: 8, color: Colors.primaryColor}}>
              {item?.recurrence}
            </Text>
          </Text>
          <Text style={styles.dateText}>
            Due date: {formatDate(item?.dueDate)}
          </Text>
        </View>
        <View style={styles.editAndMarkAsPaidContainer}>
          <TouchableOpacity
            activeOpacity={btnOpacity}
            // onPress={() => navigateToUpdateBills(item)}
            onPress={onEditPress}
            style={styles.editIconButton}>
            <EditIcon />
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={btnOpacity}
            disabled={item.status === "Unpaid" ? false : true}
            // onPress={() => updatePaymentStatus(item)}
            onPress={item.status === "Unpaid" ? onMarkPaidPress : showAlert}
            style={[styles.editIconButton, {backgroundColor: Colors.green}]}>
            <Text style={styles.markAsPaidText}>{paymentStatus}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default BillCard;
