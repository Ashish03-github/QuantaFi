import React from 'react';
import {View, Text} from 'react-native';
import {formatCurrency} from '../../../../utils/formattedText';
import {scale} from '../../../../theme/scale';
import useDashboardStyle from '../../styles/useDashboardStyle';
import {CustomizableSkeleton} from '../../../../components/common';

interface IDebtSummaryInfo {
  totalRemainingDebt?: number;
  estimatedDebtFreeTime?: string;
  loading: boolean;
}

const DebtSummaryInfo: React.FC<IDebtSummaryInfo> = ({
  totalRemainingDebt,
  estimatedDebtFreeTime,
  loading,
}) => {
  const {styles} = useDashboardStyle();

  return (
    <View>
      <Text numberOfLines={1} style={styles.remainingDebtHeadingText}>
        Total remaining debt
      </Text>
      {loading ? (
        <CustomizableSkeleton
          testID="skeleton-loader"
          card={1}
          cardWidth={scale(150)}
          cardHeight={scale(30)}
          style={styles.remainingAmountTextSkeleton}
        />
      ) : (
        <Text
          testID="remaining-debt"
          style={styles.remainingDebtAmountText}>
          {formatCurrency(totalRemainingDebt ?? 0)}
        </Text>
      )}

      <Text style={styles.estimatedTimeText}>
        Estimated time to become debt-free is
        <Text
          testID="estimated-time"
          style={styles.monthAndSavedAmountText}>
          {' '}
          {estimatedDebtFreeTime}
        </Text>
      </Text>
    </View>
  );
};

export default DebtSummaryInfo;
