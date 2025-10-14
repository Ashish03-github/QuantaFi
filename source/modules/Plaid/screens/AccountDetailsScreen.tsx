import {View} from 'react-native';
import React from 'react';
import {Content} from '../../../components/common';
import {InstitutionConnection} from '../types';
import {RouteProp, useRoute} from '@react-navigation/native';
import useBankAccountsStyles from '../styles/useBankAccountsStyles';
import {InstitutionHeader, AccountsList, TransactionsList} from '../components';

const AccountDetailsScreen: React.FC = () => {
  const route: RouteProp<{params: {data?: InstitutionConnection}}, 'params'> =
    useRoute();
  const {data} = route.params;
  const {styles} = useBankAccountsStyles();

  const handleAccountPress = (account: any) => {
    // Handle account press - navigate to account details or show more info
    console.log('Account pressed:', account);
  };

  const handleViewAllTransactions = () => {
    // Handle view all transactions press
    console.log('View all transactions pressed');
  };

  return (
    <Content containerPadding={1} headerText="Account Details">
      <View style={styles.accountDetailsContainer}>
        {/* Institution Details Section */}

        {/* Accounts Section - Fixed Height */}
        <AccountsList
          accounts={data?.accounts}
          onAccountPress={handleAccountPress}
        />

        {/* Transactions Section */}
        <TransactionsList onViewAllPress={handleViewAllTransactions} />
      </View>
    </Content>
  );
};

export default AccountDetailsScreen;
