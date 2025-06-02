import {ScrollView} from 'react-native';
import React from 'react';
import {useNavigation} from '@react-navigation/native';
import {DrawerNavigation} from '../navigation';
import {Button, Content} from '../components/common';
import {
  DebtStatusSection,
  MonthlyBudgetAndExpensesList,
  RecentExpensesSection,
  UpcomingBillSection,
  useDashboardStyle,
  Welcome,
} from '../components/pages/Home';
import BudgetSection from '../components/pages/Home/BudgetSection';
import {
  useGetBudgetSummary,
  useGetBudgetVsExpenses,
  useGetNextUpcomingBills,
  useGetProfileInfo,
} from '../hooks';
import useGetDebtStatus from '../hooks/useGetDebtStatus';
import useGetRecentExpenses from '../hooks/useGetRecentExpenses';
import {scale} from '../theme/scale';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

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
    <Content containerPadding={1}>
      <KeyboardAwareScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        enableOnAndroid={true}
        extraScrollHeight={100}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        style={styles.container}
      >
        <Welcome />

        <MonthlyBudgetAndExpensesList loading={isLoading} />

        <BudgetSection loading={isLoading} />

        <DebtStatusSection loading={isLoading} />

        <UpcomingBillSection loading={isLoading} />

        <RecentExpensesSection loading={isLoading} />
      </KeyboardAwareScrollView>
    </Content>
  );
};

export default HomeScreen;
