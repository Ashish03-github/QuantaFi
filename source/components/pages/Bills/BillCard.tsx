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

interface BillCardProps {
  item: IBills;
  onEditPress?: (event: GestureResponderEvent) => void;
  onMarkPaidPress?: (event: GestureResponderEvent) => void;
}

const BillCard: React.FC<BillCardProps> = ({
  item,
  onEditPress,
  onMarkPaidPress,
}) => {
  const {Colors} = useTheme();
  const {styles} = useBillStyles();
  return (
    <View style={styles.billItemContainer}>
      <View style={styles.billHeadingContainer}>
        <Text style={styles.billHeadingText}>{item?.name} </Text>

        <View style={{flexDirection: 'row'}}>
          {/* {item?.categories.map((item:BillCategory, i:number) => (
              <View key={i} style={styles.billTypeTextContainer} > */}
          <Text style={styles.billTypeText}> {item?.category} </Text>
          
          {/* </View>
            ))} */}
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
            onPress={onMarkPaidPress}
            style={[styles.editIconButton, {backgroundColor: Colors.green}]}>
            <Text style={styles.markAsPaidText}>Mark as paid</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default BillCard;
