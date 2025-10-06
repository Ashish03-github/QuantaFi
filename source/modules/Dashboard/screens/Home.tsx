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
import {PlaidLinkButton, PlaidLinkComponent} from '../../Plaid/components';
import {useSelector} from 'react-redux';
import {RootState} from '../../../redux/store';
import usePlaidLinkController from '../../Plaid/controllers/usePlaidLinkController';

const HomeScreen = () => {
  const {styles} = useDashboardStyle();
  const {isLoading} = useHomeScreenController();
  const [isPlaidLoading, setIsPlaidLoading] = useState(false);

  const {userDetails} = useSelector((state: RootState) => state.loginReducer);
  const {openPlaidLink, isLoading: isPlaidControllerLoading} =
    usePlaidLinkController();

  const linkBankAccount = async () => {
    if (!userDetails?.accessToken) {
      Alert.alert('Error', 'Please log in to connect your bank account.');
      return;
    }

    try {
      setIsPlaidLoading(true);
      await openPlaidLink();
    } catch (error) {
      console.error('Error opening Plaid Link:', error);
    } finally {
      setIsPlaidLoading(false);
    }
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

        <PlaidLinkButton
          title="Connect Bank Account"
          onPress={linkBankAccount}
          loading={isPlaidControllerLoading}
          disabled={isPlaidControllerLoading}
        />
      </View>
    </Content>
  );
};

export default HomeScreen;
