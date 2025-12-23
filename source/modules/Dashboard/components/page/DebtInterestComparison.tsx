import React from 'react';
import {View, Text} from 'react-native';
import {formatCurrency} from '../../../../utils/formattedText';
import useDashboardStyle from '../../styles/useDashboardStyle';
import {CustomizableSkeleton} from '../../../../components/common';

interface IDebtInterestComparison {
  avalancheInterest?: string | null;
  snowballInterest?: string | null;
  loading: boolean;
}

const DebtInterestComparison: React.FC<IDebtInterestComparison> = ({
  avalancheInterest,
  snowballInterest,
  loading,
}) => {
  const {styles} = useDashboardStyle();

  const renderInterestItem = (
    method: string,
    amount?: string | null,
    testID?: string,
  ) => (
    <View style={styles.remainingDebtAndInterestItem}>
      <Text numberOfLines={1} style={styles.remainingDebtText}>
        Total interest to be paid
      </Text>
      <Text numberOfLines={1} style={styles.remainingDebtText}>
        ({method})
      </Text>
      <Text
        testID={testID}
        numberOfLines={1}
        style={styles.remainingAmountText}>
        {formatCurrency(amount ?? 0)}
      </Text>
    </View>
  );

  return (
    <View style={styles.remainingDebtAndInterestContainer}>
      {loading ? (
        <CustomizableSkeleton
          card={1}
          testID="skeleton-loader"
          style={styles.remainingDebtAndInterestItem}
        />
      ) : (
        renderInterestItem(
          'Avalanche Method',
          avalancheInterest,
          'avalanche-interest-amount',
        )
      )}

      {loading ? (
        <CustomizableSkeleton
          card={1}
          testID="skeleton-loader"
          style={styles.remainingDebtAndInterestItem}
        />
      ) : (
        renderInterestItem(
          'Snowball Method',
          snowballInterest,
          'snowball-interest-amount',
        )
      )}
    </View>
  );
};

export default DebtInterestComparison;
