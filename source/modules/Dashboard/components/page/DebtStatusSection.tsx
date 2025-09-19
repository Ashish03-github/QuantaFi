import React from 'react';
import {View} from 'react-native';
import useDashboardStyle from '../../styles/useDashboardStyle';
import {useDebtStatusSectionController} from '../../controllers';
import {BannerAdComponent} from '../../../../components/common';
import DebtStatusHeader from './DebtStatusHeader';
import DebtSummaryInfo from './DebtSummaryInfo';
import DebtInterestComparison from './DebtInterestComparison';
import adUnits from '../../../../utils/bannerAdsId';

interface IDebtStatusSection {
  loading: boolean;
}

const DebtStatusSection: React.FC<IDebtStatusSection> = ({loading}) => {
  const {styles} = useDashboardStyle();

  const {
    hasDebtData,
    navigation,
    totalRemainingDebt,
    estimatedDebtFreeTime,
    avalancheInterest,
    snowballInterest,
  } = useDebtStatusSectionController();

  console.log(
    'TOTAL_REMAINING =>',
    totalRemainingDebt,
    estimatedDebtFreeTime,
    avalancheInterest,
    snowballInterest,
  );

  return (
    <>
      {hasDebtData ? (
        <View testID="debt-section" style={styles.debtSectionContainer}>
          <DebtStatusHeader
            onViewAllLoans={() => navigation.navigate('Debt')}
          />

          <DebtSummaryInfo
            totalRemainingDebt={totalRemainingDebt}
            estimatedDebtFreeTime={estimatedDebtFreeTime}
            loading={loading}
          />

          <DebtInterestComparison
            avalancheInterest={avalancheInterest}
            snowballInterest={snowballInterest}
            loading={loading}
          />
        </View>
      ) : null}
    </>
  );
};

export default DebtStatusSection;
