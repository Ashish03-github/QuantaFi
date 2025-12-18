import React, {useEffect} from 'react';
import {Content} from '../../../components/common';
import CrashReporter from '../../../utils/crashlytics/CrashReporter';
import useBankAccountsStyles from '../styles/useBankAccountsStyles';
import PlaidIntegrationSection from '../components/PlaidIntegrationSection';

const BankAccountsScreen: React.FC = () => {
  const {styles} = useBankAccountsStyles();

  useEffect(() => {
    CrashReporter.setScreen('Bank Accounts Screen');
  }, []);

  return (
    <Content headerText="Bank Accounts">
      <PlaidIntegrationSection compact={false} showHeader={true} />
    </Content>
  );
};

export default BankAccountsScreen;
