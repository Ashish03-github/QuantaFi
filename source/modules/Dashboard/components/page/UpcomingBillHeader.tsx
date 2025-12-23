import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import useDashboardStyle from '../../styles/useDashboardStyle';

interface IUpcomingBillHeader {
  onViewAllBills: () => void;
}

const UpcomingBillHeader: React.FC<IUpcomingBillHeader> = ({
  onViewAllBills,
}) => {
  const {styles} = useDashboardStyle();

  return (
    <View style={styles.sectionHeadingContainer}>
      <Text testID="section-heading" style={styles.sectionHeadingText}>
        Upcoming Bills
      </Text>
      <TouchableOpacity
        testID="view-all-btn"
        onPress={onViewAllBills}>
        <Text style={styles.sectionHeadingUnderlineText}>
          View All Bills
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default UpcomingBillHeader;
