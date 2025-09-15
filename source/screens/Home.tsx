import {ScrollView, View} from 'react-native';
import React from 'react';
import {BannerAdComponent, Button, Content} from '../components/common';
import {
  DebtStatusSection,
  MonthlyBudgetAndExpensesList,
  RecentExpensesSection,
  UpcomingBillSection,
  Welcome,
} from '../modules/Dashboard/components/page';
import BudgetSection from '../modules/Dashboard/components/page/BudgetSection';
import {
  useGetBudgetSummary,
  useGetBudgetVsExpenses,
  useGetNextUpcomingBills,
  useGetDebtStatus,
  useGetRecentExpenses,
} from '../hooks';
import {useGetProfileInfo} from '../modules/Profile/hooks';
import adUnits from '../utils/bannerAdsId';
import useDashboardStyle from '../modules/Dashboard/styles/useDashboardStyle';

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
    </Content>
  );
};

export default HomeScreen;
