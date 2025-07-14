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
  selectedTab?:"Upcoming Bills" | "Past Bills";
  onEditPress?: (event: GestureResponderEvent) => void;
  onMarkPaidPress?: () => void;
}

const BillCard = ({
  item,
  selectedTab, 
  onEditPress, 
  onMarkPaidPress
}: BillCardProps) => {
  const { showToast } = useToast()
  const {Colors, Fonts} = useTheme();
  const {styles} = useBillStyles();
  
  let paymentStatus = item.status === "Unpaid" ? "Mark as Paid" : item.status
  const showAlert = () =>{
    showToast("error",`${item.name} bill is already paid.`)
  }

  return (
    <View style={styles.billItemContainer}>
      <View style={styles.billHeadingContainer}>
        <Text style={styles.billHeadingText}>{item?.name} </Text>

        <View style={{flexDirection: 'row', flexWrap:"wrap"}}>
          <Text style={styles.billTypeText}> {item?.category} </Text>
          <Text style={styles.billTypeText}> {item?.paymentMethod} </Text>
        </View>
      </View>

      <View style={styles.billDetailsTextContainer}>
        <View style={{flex: 1}}>
          <Text numberOfLines={2} style={styles.billDetailsText}>
            {item?.notes}
          </Text>
        </View>
      </View>

      <View style={styles.billPriceContainer}>
        <View style={styles.priceAndDueDateContainer}>
          <Text numberOfLines={1} style={styles.priceText}>
            {formatCurrency(item?.amount)}{' '}
            <Text style={{...Fonts.sz12, color: Colors.primaryColor}}>
              {item?.recurrence}
            </Text>
          </Text>
          <Text style={styles.dateText}>
            Due date: {formatDate(item?.dueDate)}
          </Text>
        </View>
        <View style={styles.editAndMarkAsPaidContainer}>

          { selectedTab === "Upcoming Bills" ? (
            <TouchableOpacity
              activeOpacity={btnOpacity}
              // onPress={() => navigateToUpdateBills(item)}
              onPress={onEditPress}
              style={styles.editIconButton}>
              <EditIcon width={16} height={16}/>
            </TouchableOpacity>
          ) :null }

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
