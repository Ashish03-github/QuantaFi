import {View, Text, StyleProp, ViewStyle} from 'react-native';
import React, {useEffect, useState} from 'react';
import useDebtStyle from './useDebtStyle';
import {useGetDebtComparision} from '../hooks';
import {CustomizableSkeleton} from '../../../components/common';
import {DebtMethodInfo, Debt} from '../types';
import {formatCurrency} from '../../../utils/formattedText';
import CrashReporter from '../../../utils/Crashlytics/CrashReporter';

interface LoaderProps {
  loading: boolean;
  skeletonStyle?: StyleProp<ViewStyle>;
  children?: React.ReactNode;
}

interface IDebtSummary {
  activeTab: 'snowballMethod' | 'avalancheMethod';
  loading: boolean;
  activeDebt: Debt[];
}

const DebtSummary = ({activeTab, loading, activeDebt}: IDebtSummary) => {
  const {styles} = useDebtStyle();
  const [data, setData] = useState<DebtMethodInfo>();

  // hooks
  const {comparisonData, getDebtComparision} = useGetDebtComparision();

  useEffect(() => {
    CrashReporter.logEvent('DebtSummary Component mounted', {activeTab});
  }, []);

  useEffect(() => {
    if (activeDebt && activeDebt.length > 0) {
      CrashReporter.logEvent('Fetching debt comparison data', {activeTab});
      getDebtComparision();
    } else {
      // Clear data when no active debts
      setData(undefined);
      CrashReporter.logEvent('No active debts, clearing summary data');
    }
  }, [loading, activeDebt]);

  useEffect(() => {
    try {
      if (comparisonData && activeDebt && activeDebt.length > 0) {
        const methodData = activeTab === 'snowballMethod' 
          ? comparisonData.snowballMethod 
          : comparisonData.avalancheMethod;
        setData(methodData);
        CrashReporter.logEvent('Comparison data updated', {
          activeTab,
          hasData: !!methodData,
        });
      }
    } catch (error) {
      CrashReporter.reportScreenError('DebtSummary', error, {
        reason: 'Error while updating comparisonData state',
      });
    }
  }, [activeTab, comparisonData, activeDebt]);

  const LoaderOrContent = ({loading, skeletonStyle, children}: LoaderProps) =>
    loading ? (
      <CustomizableSkeleton card={1} style={skeletonStyle} />
    ) : (
      <>{children}</>
    );

  const shouldRenderSummary = React.useMemo(() => {
    const shouldRender = (
      activeDebt &&
      activeDebt.length > 0 &&
      !!data?.estimatedTimeToDebtFree &&
      !!data?.totalInterestPaid &&
      !!data?.totalInterestSaved
    );    
    return shouldRender;
  }, [activeDebt, data]);

  return (
    <>
      {shouldRenderSummary && (
        <View style={styles.remainingDebtAndInterestItemContainer}>
          <View style={styles.remainingDebtAndInterestContainer}>
            <LoaderOrContent
              loading={loading}
              skeletonStyle={styles.remainingDebtAndInterestItem}>
              <View style={styles.remainingDebtAndInterestItem}>
                <Text
                  testID="remaining-debt-label"
                  style={styles.remainingDebtText}>
                  Total remaining debt
                </Text>
                <Text
                  testID="remaining-debt-value"
                  style={styles.remainingAmountText}>
                  {formatCurrency(
                    comparisonData?.totalRemainingDebt?.replace('$', ''),
                  )}
                </Text>
              </View>
            </LoaderOrContent>

            <LoaderOrContent
              loading={loading}
              skeletonStyle={styles.remainingDebtAndInterestItem}>
              <View style={styles.remainingDebtAndInterestItem}>
                <Text
                  testID="interest-paid-label"
                  style={styles.remainingDebtText}>
                  Total interest to be paid
                </Text>
                <Text
                  testID="interest-paid-value"
                  style={styles.remainingAmountText}>
                  {formatCurrency(data?.totalInterestPaid?.replace('$', ''))}
                </Text>
              </View>
            </LoaderOrContent>
          </View>

          <LoaderOrContent
            loading={loading}
            skeletonStyle={styles.estimatedTimeTextSkeleton}>
            <Text testID="estimated-time-text" style={styles.estimatedTimeText}>
              Estimated time to become debt-free is
              <Text
                testID="estimated-time-value"
                style={styles.monthAndSavedAmountText}>
                {' '}
                {data?.estimatedTimeToDebtFree}
              </Text>
            </Text>
          </LoaderOrContent>

          <LoaderOrContent
            loading={loading}
            skeletonStyle={styles.savedInterestTextSkeleton}>
            <Text testID="interest-saved-text" style={styles.savedInterestText}>
              Total interest saved
              <Text
                testID="interest-saved-value"
                style={styles.monthAndSavedAmountText}>
                {' '}
                {data?.totalInterestSaved}
              </Text>
            </Text>
          </LoaderOrContent>
        </View>
      )}
    </>
  );
};

export default DebtSummary;
