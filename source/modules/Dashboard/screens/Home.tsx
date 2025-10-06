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
import {createLinkToken, exchangePublicToken} from '../../Plaid/services';
import {
  create,
  open,
  destroy,
  LinkLogLevel,
  LinkIOSPresentationStyle,
} from 'react-native-plaid-link-sdk';

const HomeScreen = () => {
  const {styles} = useDashboardStyle();
  const {isLoading} = useHomeScreenController();
  const [isPlaidLoading, setIsPlaidLoading] = useState(false);

  const {userDetails} = useSelector((state: RootState) => state.loginReducer);

  const handlePlaidSuccess = useCallback(
    async (success: any) => {
      const {publicToken, metadata} = success;
      try {
        console.log('Plaid Link Success:', {publicToken, metadata});

        // Exchange public token for access token
        const exchangeData = {
          public_token: publicToken,
          institution_id: metadata.institution?.institution_id || '',
          accounts: metadata.accounts || [],
        };

        const response = await exchangePublicToken(
          exchangeData,
          userDetails?.accessToken || '',
        );
        console.log('Token Exchange Success:', response);

        Alert.alert(
          'Success!',
          'Your bank account has been connected successfully!',
          [{text: 'OK'}],
        );
      } catch (error) {
        console.error('Error exchanging public token:', error);
        Alert.alert(
          'Error',
          'Failed to connect your bank account. Please try again.',
          [{text: 'OK'}],
        );
      }
    },
    [userDetails?.accessToken],
  );

  const handlePlaidExit = useCallback((linkExit: any) => {
    const {error, metadata} = linkExit;
    console.log('Plaid Link Exit:', {error, metadata});
    if (error) {
      Alert.alert(
        'Connection Cancelled',
        'Bank account connection was cancelled or failed.',
        [{text: 'OK'}],
      );
    }
  }, []);

  const linkBankAccount = async () => {
    if (!userDetails?.accessToken) {
      Alert.alert('Error', 'Please log in to connect your bank account.');
      return;
    }

    try {
      setIsPlaidLoading(true);
      destroy();

      const response = await createLinkToken(userDetails.accessToken);

      const tokenConfiguration = {
        token: response.link_token,
        logLevel: LinkLogLevel.ERROR,
        noLoadingState: false,
      };

      const openProps = {
        onSuccess: handlePlaidSuccess,
        onExit: handlePlaidExit,
        iOSPresentationStyle: LinkIOSPresentationStyle.MODAL,
        logLevel: LinkLogLevel.ERROR,
      };

      create(tokenConfiguration);
      open(openProps);
    } catch (error) {
      console.error('Error creating link token:', error);
      Alert.alert(
        'Error',
        'Failed to initialize bank connection. Please try again.',
        [{text: 'OK'}],
      );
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
          loading={isPlaidLoading}
          disabled={isPlaidLoading}
        />
      </View>
    </Content>
  );
};

export default HomeScreen;
