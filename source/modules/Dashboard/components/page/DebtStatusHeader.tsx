import React from 'react';
import {View, Text} from 'react-native';
import useDashboardStyle from '../../styles/useDashboardStyle';

interface IDebtStatusHeader {
  onViewAllLoans: () => void;
}

const DebtStatusHeader: React.FC<IDebtStatusHeader> = ({onViewAllLoans}) => {
  const {styles} = useDashboardStyle();

  return (
    <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
      <Text testID="section-heading" style={styles.sectionHeadingText}>
        Debt status
      </Text>
      <Text
        onPress={onViewAllLoans}
        style={styles.sectionHeadingUnderlineText}>
        View All Loans
      </Text>
    </View>
  );
};

export default DebtStatusHeader;
