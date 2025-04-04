import {
  View,
  Text,
  Pressable,
  GestureResponderEvent,
  TouchableOpacity,
} from 'react-native';
import React from 'react';
import {useTheme} from '../../../hooks';
import useBillStyles from './useBillStyles';
import {IBills} from '../../../hooks/index.type';
import {formatDate} from './config';
import {EditIcon} from '../../../../assets/icons';
import {btnOpacity} from '../../../theme/variables';
import { useUpdatePaymentStatus } from '../../../hooks/useUpdatePaymentStatus';

interface BillCardProps {
  item: IBills;
  onEditPress?: (event: GestureResponderEvent) => void;
  onMarkPaidPress?: () => void;
}

const BillCard = ({
  item,
  onEditPress,
  onMarkPaidPress,
}:BillCardProps) => {
  const {Colors} = useTheme();
  const {styles} = useBillStyles();

  const { updatePaymentStatus } = useUpdatePaymentStatus(item?._id)


  const updateUsersPaymentStatus = async () => {
    let data = {
      "name": item.name,
      "amount": item.amount,
      "dueDate": item.dueDate,
      "recurrence": item.recurrence,
      "category": item.category,
      "paymentMethod": item.paymentMethod,
      "notes": item.notes,
      "status": "Paid",
      "daysBefore": item.daysBefore,
      "timeOfDay": item.timeOfDay,
      "type": "Email"
    }
    try {
      await updatePaymentStatus(data)
    } catch (error) {
      console.log("Error :",error)
    } finally {

    }
  };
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
            {'$'}
            {item?.amount}{' '}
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
            // onPress={() => updatePaymentStatus(item)}
            onPress={updateUsersPaymentStatus}
            style={[styles.editIconButton, {backgroundColor: Colors.green}]}>
            <Text style={styles.markAsPaidText}>Mark as paid</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default BillCard;
