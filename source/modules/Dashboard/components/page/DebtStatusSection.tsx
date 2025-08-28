import React from 'react';
import {View, Text} from 'react-native';
import {useNavigation} from '@react-navigation/native';

import CustomizableSkeleton from '../../../../components/common/CustomizableSkeleton';
import {DrawerNavigation} from '../../../../navigation';
import {formatCurrency} from '../../../../utils/formattedText';
import {LoaderProps} from '../../../../screens/DebtManagement';
import useGetDebtStatus from '../../../../hooks/useGetDebtStatus';
import {scale} from '../../../../theme/scale';

import useDashboardStyle from './useDashboardStyle';
import {useDebtStatusSectionController} from '../../controllers';

interface IDebtStatusSection {
  loading: boolean;
}

const DebtStatusSection: React.FC<IDebtStatusSection> = ({loading}) => {
  const {styles} = useDashboardStyle();

  const {
    hasDebtData,
    debtStatus,
    navigation,
    totalRemainingDebt,
    estimatedDebtFreeTime,
    avalancheInterest,
    snowballInterest,
  } = useDebtStatusSectionController();

  const LoaderOrContent = ({loading, skeletonStyle, children}: LoaderProps) => {
    return loading ? (
      <CustomizableSkeleton
        testID="skeleton-loader"
        card={1}
        style={skeletonStyle}
      />
    ) : (
      children
    );
  };

  return (
    <>
      {hasDebtData ? (
        <View testID="debt-section" style={styles.debtSectionContainer}>
          <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
            <Text testID="section-heading" style={styles.sectionHeadingText}>
              Debt status
            </Text>
            <Text
              onPress={() => navigation.navigate('Debt')}
              style={styles.sectionHeadingUnderlineText}>
              View All Loans
            </Text>
          </View>

          <View>
            <Text numberOfLines={1} style={styles.remainingDebtHeadingText}>
              Total remaining debt
            </Text>
            <LoaderOrContent
              loading={loading}
              cardWidth={scale(150)}
              cardHeight={scale(30)}
              skeletonStyle={styles.remainingAmountTextSkeleton}>
              <Text
                testID="remaining-debt"
                style={styles.remainingDebtAmountText}>
                {formatCurrency(totalRemainingDebt ?? 0)}
              </Text>
            </LoaderOrContent>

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

          <View style={styles.remainingDebtAndInterestContainer}>
            <LoaderOrContent
              loading={loading}
              skeletonStyle={styles.remainingDebtAndInterestItem}>
              <View style={styles.remainingDebtAndInterestItem}>
                <Text numberOfLines={1} style={styles.remainingDebtText}>
                  Total interest to be paid
                </Text>
                <Text numberOfLines={1} style={styles.remainingDebtText}>
                  (Avalanche Method)
                </Text>
                <Text
                  testID="avalanche-interest-amount"
                  style={styles.remainingAmountText}>
                  {formatCurrency(avalancheInterest ?? 0)}
                </Text>
              </View>
            </LoaderOrContent>

            <LoaderOrContent
              loading={loading}
              skeletonStyle={styles.remainingDebtAndInterestItem}>
              <View style={styles.remainingDebtAndInterestItem}>
                <Text numberOfLines={1} style={styles.remainingDebtText}>
                  Total interest to be paid
                </Text>
                <Text numberOfLines={1} style={styles.remainingDebtText}>
                  (Snowball Method)
                </Text>
                <Text
                  testID="snowball-interest-amount"
                  numberOfLines={1}
                  style={styles.remainingAmountText}>
                  {formatCurrency(snowballInterest ?? 0)}
                </Text>
              </View>
            </LoaderOrContent>
          </View>
        </View>
      ) : null}
    </>
  );
};

export default DebtStatusSection;
