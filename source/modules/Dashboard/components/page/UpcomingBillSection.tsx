import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import useDashboardStyle from './useDashboardStyle';
import {useNavigation} from '@react-navigation/native';
import {useTheme} from '../../../../hooks';
import {useGetNextUpcomingBills} from '../../hooks';
import {SCREEN_WIDTH} from '../../../../theme/layout';
import {formatCurrency} from '../../../../utils/formattedText';
import {DrawerNavigation} from '../../../../navigation';
import {moderateScale, verticalScale} from '../../../../theme/scale';
import {CustomizableSkeleton} from '../../../../components/common';
import {formatDate} from '../../../../components/pages/Bills/config';
import {useUpcomingBillSectionController} from '../../controllers';
interface IUpcomingBillSection {
  loading: boolean;
}

const UpcomingBillSection: React.FC<IUpcomingBillSection> = ({loading}) => {
  const {styles} = useDashboardStyle();
  const {Colors} = useTheme();
  const {comingBill, navigation, hasBill, notHaveBill, bill} =
    useUpcomingBillSectionController(loading);
  // const {comingBill} = useGetNextUpcomingBills();
  // const navigation = useNavigation<DrawerNavigation>();

  // const hasBill = !loading && comingBill.length > 0;
  // const notHaveBill = !loading && comingBill.length === 0;
  // const bill = comingBill?.[0];

  const renderBillCard = () => (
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

  return (
    <>
      {hasBill ? (
        <View
          testID="upcoming-bill-section"
          style={styles.upcomingBillSectionContainer}>
          <View style={styles.sectionHeadingContainer}>
            <Text testID="section-heading" style={styles.sectionHeadingText}>
              Upcoming Bills
            </Text>
            <TouchableOpacity
              testID="view-all-btn"
              onPress={() => navigation.navigate('Bills')}>
              <Text style={styles.sectionHeadingUnderlineText}>
                View All Bills
              </Text>
            </TouchableOpacity>
          </View>
          {renderBillCard()}
        </View>
      ) : !notHaveBill ? (
        <CustomizableSkeleton
          testID="skeleton-loader"
          card={1}
          style={{
            marginHorizontal: moderateScale(16),
            marginTop: verticalScale(20),
          }}
          cardWidth={SCREEN_WIDTH}
          cardHeight={verticalScale(130)}
        />
      ) : null}
    </>
  );
};

export default UpcomingBillSection;
