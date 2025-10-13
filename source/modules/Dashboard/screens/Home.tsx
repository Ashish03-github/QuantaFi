import {ScrollView, View, Alert} from 'react-native';
import React, {useState, useCallback} from 'react';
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
import {PlaidLinkButton} from '../../Plaid/components';

const HomeScreen = () => {
  const {styles} = useDashboardStyle();
  const {isLoading, linkBankAccount, isPlaidControllerLoading} =
    useHomeScreenController();

  return (
    <Content testID="home-screen" containerPadding={1}>
      <View style={styles.container}>
        <Welcome />

        <MonthlyBudgetAndExpensesList loading={isLoading} />

        <BudgetSection loading={isLoading} />

        <DebtStatusSection loading={isLoading} />

        <UpcomingBillSection loading={isLoading} />

        <RecentExpensesSection loading={isLoading} />

        {/* <PlaidLinkButton
          title="Connect Bank Account"
          onPress={linkBankAccount}
          loading={isPlaidControllerLoading}
          disabled={isPlaidControllerLoading}
        /> */}
      </View>
    </Content>
  );
};

export default HomeScreen;
