import React from 'react';
import {View} from 'react-native';
import {AccountsList} from '../../../Plaid/components/AccountDetailsComponents';
import {InstitutionAccountWithBalance} from '../../../Plaid/types';

// Dummy data for accounts
const dummyAccounts: InstitutionAccountWithBalance[] = [
  {
    accountId: 'acc_001',
    name: 'Chase Total Checking',
    type: 'depository',
    subtype: 'checking',
    mask: '0001',
    balances: {
      available: 5420.5,
      current: 5420.5,
      limit: null,
      isoCurrencyCode: 'USD',
      unofficialCurrencyCode: null,
    },
  },
  {
    accountId: 'acc_002',
    name: 'Chase Savings',
    type: 'depository',
    subtype: 'savings',
    mask: '0002',
    balances: {
      available: 12500.0,
      current: 12500.0,
      limit: null,
      isoCurrencyCode: 'USD',
      unofficialCurrencyCode: null,
    },
  },
];

const ConnectedBanksSection: React.FC = () => {
  // Using dummy data instead of API call
  const accounts = dummyAccounts;
  const isLoading = false;

  return <AccountsList accounts={accounts} balancesLoading={isLoading} />;
};

export default ConnectedBanksSection;
