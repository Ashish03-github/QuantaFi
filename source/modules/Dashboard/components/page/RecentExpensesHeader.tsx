import React from 'react';
import {View, Text} from 'react-native';
import useDashboardStyle from '../../styles/useDashboardStyle';

interface IRecentExpensesHeader {
  onViewDetails: () => void;
}

const RecentExpensesHeader: React.FC<IRecentExpensesHeader> = ({
  onViewDetails,
}) => {
  const {styles} = useDashboardStyle();

  return (
    <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
      <Text testID="section-heading" style={styles.sectionHeadingText}>
        Recent Expenses
      </Text>

      <Text
        testID="view-details-btn"
        onPress={onViewDetails}
        style={styles.sectionHeadingUnderlineText}>
        View Details
      </Text>
    </View>
  );
};

export default RecentExpensesHeader;
