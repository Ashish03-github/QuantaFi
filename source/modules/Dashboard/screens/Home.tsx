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
import {PlaidLinkButton, PlaidLinkComponent} from '../../Plaid/components';
import {useSelector} from 'react-redux';
import {RootState} from '../../../redux/store';
import {createLinkToken} from '../../Plaid/services';

const HomeScreen = () => {
  const {styles} = useDashboardStyle();
  const {isLoading} = useHomeScreenController();

  const {userDetails} = useSelector((state: RootState) => state.loginReducer);

  const linkBankAccount = async () => {
    const response = await createLinkToken(userDetails?.accessToken || '');
    console.log('Link Token:', response.link_token);
  };

  return (
    <Content testID="home-screen" containerPadding={1}>
      <View style={styles.container}>
        <Welcome />

        <MonthlyBudgetAndExpensesList loading={isLoading} />

        <BudgetSection loading={isLoading} />

        <DebtStatusSection loading={isLoading} />

        <UpcomingBillSection loading={isLoading} />

        <RecentExpensesSection loading={isLoading} />

        <PlaidLinkButton title="Proceed" onPress={linkBankAccount} />
      </View>
    </Content>
  );
};

export default HomeScreen;
