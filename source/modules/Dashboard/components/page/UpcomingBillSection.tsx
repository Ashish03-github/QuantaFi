import React from 'react';
import {View} from 'react-native';
import useDashboardStyle from '../../styles/useDashboardStyle';
import {useUpcomingBillSectionController} from '../../controllers';
import UpcomingBillHeader from './UpcomingBillHeader';
import UpcomingBillCard from './UpcomingBillCard';
import UpcomingBillSkeleton from './UpcomingBillSkeleton';

interface IUpcomingBillSection {
  loading: boolean;
}

const UpcomingBillSection: React.FC<IUpcomingBillSection> = ({loading}) => {
  const {styles} = useDashboardStyle();
  const {navigation, hasBill, notHaveBill, bill} =
    useUpcomingBillSectionController(loading);

  return (
    <>
      {hasBill ? (
        <View
          testID="upcoming-bill-section"
          style={styles.upcomingBillSectionContainer}>
          <UpcomingBillHeader
            onViewAllBills={() => navigation.navigate('Bills')}
          />
          <UpcomingBillCard bill={bill} />
        </View>
      ) : !notHaveBill ? (
        <UpcomingBillSkeleton />
      ) : null}
    </>
  );
};

export default UpcomingBillSection;
