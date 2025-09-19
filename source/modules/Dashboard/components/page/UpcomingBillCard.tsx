import React from 'react';
import {View, Text} from 'react-native';
import {formatCurrency} from '../../../../utils/formattedText';
import {formatDate} from '../../../Bills/components';
import {useTheme} from '../../../../hooks';
import useDashboardStyle from '../../styles/useDashboardStyle';

interface IBill {
  name: string;
  category: string;
  paymentMethod: string;
  notes: string;
  amount: number;
  recurrence: string;
  dueDate: string;
}

interface IUpcomingBillCard {
  bill: IBill;
}

const UpcomingBillCard: React.FC<IUpcomingBillCard> = ({bill}) => {
  const {styles} = useDashboardStyle();
  const {Colors} = useTheme();

  return (
    <View testID="bill-card" style={styles.billItemContainer}>
      <View style={styles.billHeadingContainer}>
        <Text testID="bill-name" style={styles.billHeadingText}>
          {bill.name}
        </Text>
        <View style={{flexDirection: 'row'}}>
          <Text style={styles.billTypeText}>{bill.category}</Text>
          <Text style={styles.billTypeText}>{bill.paymentMethod}</Text>
        </View>
      </View>

      <View style={styles.billDetailsTextContainer}>
        <Text numberOfLines={2} style={styles.billDetailsText}>
          {bill.notes}
        </Text>
      </View>

      <View style={styles.billPriceContainer}>
        <View style={styles.priceAndDueDateContainer}>
          <Text testID="" style={styles.priceText}>
            {formatCurrency(bill.amount)}{' '}
            <Text style={{fontSize: 10, color: Colors.primaryColor}}>
              {bill.recurrence}
            </Text>
          </Text>
          <Text style={styles.dateText}>
            Due date: {formatDate(bill.dueDate)}
          </Text>
        </View>
      </View>
    </View>
  );
};

export default UpcomingBillCard;
