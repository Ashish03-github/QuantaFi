import React, {useEffect, useCallback, useState} from 'react';
import {View, Text, FlatList, TouchableOpacity} from 'react-native';
import {scale} from '../../../theme/scale';
import {Button, Content} from '../../../components/common';
import CrashReporter from '../../../utils/crashlytics/CrashReporter';
import useBankAccountsStyles from '../styles/useBankAccountsStyles';
import Bank from '../assets/Bank';
import PlaidIntegrationSection from '../components/PlaidIntegrationSection';

const BankAccountsScreen: React.FC = () => {
  const {styles} = useBankAccountsStyles();

  useEffect(() => {
    CrashReporter.setScreen('Bank Accounts Screen');
  }, []);

  return (
    <Content headerText="Bank Accounts">
      {/* Full Plaid Integration Flow - Non-compact mode */}
      <PlaidIntegrationSection compact={false} showHeader={false} />
    </Content>
  );
};

export default BankAccountsScreen;
