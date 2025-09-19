import React, {Fragment} from 'react';
import {View} from 'react-native';
import useDashboardStyle from '../../styles/useDashboardStyle';
import {BannerAdComponent} from '../../../../components/common';
import {useRecentExpensesSectionController} from '../../controllers';
import RecentExpensesHeader from './RecentExpensesHeader';
import RecentExpensesList from './RecentExpensesList';
import RecentExpensesSkeleton from './RecentExpensesSkeleton';
import adUnits from '../../../../utils/bannerAdsId';

interface IRecentExpensesSection {
  loading: boolean;
}

const RecentExpensesSection: React.FC<IRecentExpensesSection> = ({loading}) => {
  const {styles} = useDashboardStyle();
  const {navigation, recentExpenses} = useRecentExpensesSectionController();

  return (
    <Fragment>
      {loading && <RecentExpensesSkeleton />}

      <View
        testID="recent-expense-section"
        style={styles.recentExpensesSectionContainer}>
        <RecentExpensesHeader
          onViewDetails={() => navigation.navigate('Expenses')}
        />

        {!loading && <RecentExpensesList recentExpenses={recentExpenses} />}
      </View>

      <BannerAdComponent adUnitId={adUnits.dashboardBanner} />
    </Fragment>
  );
};

export default RecentExpensesSection;
