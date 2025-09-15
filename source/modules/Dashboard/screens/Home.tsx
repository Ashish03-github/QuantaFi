import {ScrollView, View} from 'react-native';
import React from 'react';
import {Content} from '../../../components/common';
import {
  DebtStatusSection,
  MonthlyBudgetAndExpensesList,
  RecentExpensesSection,
  UpcomingBillSection,
  Welcome,
} from '../components/page';
import useDashboardStyle from '../styles/useDashboardStyle';
import BudgetSection from '../components/page/BudgetSection';

import {useHomeScreenController} from '../controllers';

const HomeScreen = () => {
  const {styles} = useDashboardStyle();
  const {isLoading} = useHomeScreenController();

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
