import React from 'react';
import {View, StyleSheet} from 'react-native';
import {verticalScale} from '../../../../theme/scale';
import TransactionTimeRangeFilter, {TimeRange} from './TransactionTimeRangeFilter';
import TransactionDuplicateAlert from './TransactionDuplicateAlert';

interface TransactionListHeaderProps {
  selectedRange: TimeRange;
  onRangeChange: (range: TimeRange) => void;
  duplicateCount: number;
  onReviewDuplicates: () => void;
}

const TransactionListHeader: React.FC<TransactionListHeaderProps> = ({
  selectedRange,
  onRangeChange,
  duplicateCount,
  onReviewDuplicates,
}) => {
  return (
    <View style={styles.headerSection}>
      <TransactionTimeRangeFilter
        selectedRange={selectedRange}
        onRangeChange={onRangeChange}
      />
      <TransactionDuplicateAlert
        duplicateCount={duplicateCount}
        onReview={onReviewDuplicates}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  headerSection: {
    paddingVertical: verticalScale(8),
  },
});

export default TransactionListHeader;

