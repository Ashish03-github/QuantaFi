import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import useDashboardStyle from './useDashboardStyle';
import { useGetNextUpcomingBills, useTheme } from '../../../hooks';
import { formatDate } from '../Bills/config';
import { CustomizableSkeleton } from '../../common';
import { moderateScale, scale, verticalScale } from '../../../theme/scale';
import { useNavigation } from '@react-navigation/native';
import { DrawerNavigation } from '../../../navigation';
import { formatCurrency } from '../../../utils/formattedText';
import { SCREEN_WIDTH } from '../../../theme/layout';

interface IUpcomingBillSection {
  loading: boolean;
}

const UpcomingBillSection: React.FC<IUpcomingBillSection> = ({ loading }) => {
  const { styles } = useDashboardStyle();
  const { Colors } = useTheme();
  const { comingBill } = useGetNextUpcomingBills();
  const navigation = useNavigation<DrawerNavigation>();

  const hasBill = !loading && comingBill.length > 0;
  const notHaveBill = !loading && comingBill.length === 0;
  const bill = comingBill?.[0];

  const renderBillCard = () => (
    <View style={styles.billItemContainer}>
      <View style={styles.billHeadingContainer}>
        <Text style={styles.billHeadingText}>{bill.name}</Text>
        <View style={{ flexDirection: 'row' }}>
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
          <Text style={styles.priceText}>
            {formatCurrency(bill.amount)}{' '}
            <Text style={{ fontSize: 10, color: Colors.primaryColor }}>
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

  return (
    <>
        { hasBill ? (
              <View style={styles.upcomingBillSectionContainer}>
                <View style={styles.sectionHeadingContainer}>
                    <Text style={styles.sectionHeadingText}>Upcoming Bills</Text>
                    <TouchableOpacity onPress={() => navigation.navigate('Bills')}>
                    <Text style={styles.sectionHeadingUnderlineText}>View All Bills</Text>
                    </TouchableOpacity>
                </View>
                {renderBillCard()}
              </View>
            ) : !notHaveBill ? (
              <View style={{marginHorizontal: moderateScale(16),marginVertical: verticalScale(16)}}>
                <CustomizableSkeleton 
                  card={1}
                  cardWidth={scale(SCREEN_WIDTH)}
                  cardHeight={scale(130)} 
                />
              </View>
            ) : null
        }
    </>
  );
};

export default UpcomingBillSection;
