import {ScrollView, View} from 'react-native';
import React from 'react';
import {useNavigation} from '@react-navigation/native';
import {DrawerNavigation} from '../navigation';
import {BannerAdComponent, Button, Content} from '../components/common';
import {
  DebtStatusSection,
  MonthlyBudgetAndExpensesList,
  RecentExpensesSection,
  UpcomingBillSection,
  useDashboardStyle,
  Welcome,
} from '../modules/Dashboard/components/page';
import BudgetSection from '../modules/Dashboard/components/page/BudgetSection';
import {
  useGetBudgetSummary,
  useGetBudgetVsExpenses,
  useGetNextUpcomingBills,
  useGetProfileInfo,
  useGetDebtStatus,
  useGetRecentExpenses,
} from '../hooks';
import adUnits from '../utils/bannerAdsId';

const HomeScreen = () => {
  const {styles} = useDashboardStyle();

  const {isProfileLoading} = useGetProfileInfo();
  const {isDebtStatusLoading} = useGetDebtStatus();
  const {isBudgetSummaryLoading} = useGetBudgetSummary();
  const {isComingBillLoading} = useGetNextUpcomingBills();
  const {isRecentExpenseLoading} = useGetRecentExpenses();
  const {isBudgetVsExpensesLoading} = useGetBudgetVsExpenses();

  const isLoading = React.useMemo(() => {
    return (
      isProfileLoading ||
      isBudgetVsExpensesLoading ||
      isBudgetSummaryLoading ||
      isDebtStatusLoading ||
      isComingBillLoading ||
      isRecentExpenseLoading
    );
  }, [
    isProfileLoading,
    isBudgetVsExpensesLoading,
    isBudgetSummaryLoading,
    isDebtStatusLoading,
    isComingBillLoading,
    isRecentExpenseLoading,
  ]);

  return (
    <Content testID="home-screen" containerPadding={1}>
      <View style={styles.container}>
        <Welcome />

        <MonthlyBudgetAndExpensesList loading={isLoading} />

        <BudgetSection loading={isLoading} />

        <DebtStatusSection loading={isLoading} />

        <UpcomingBillSection loading={isLoading} />

        <RecentExpensesSection loading={isLoading} />
      </View>
      <BannerAdComponent adUnitId={adUnits.dashboardBanner} />
    </Content>
  );
};

export default HomeScreen;
