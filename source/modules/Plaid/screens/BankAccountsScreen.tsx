import React, {useEffect, useCallback, useState} from 'react';
import {View, Text, FlatList, TouchableOpacity} from 'react-native';
import {scale} from '../../../theme/scale';
import {Button, Content} from '../../../components/common';
import CrashReporter from '../../../utils/crashlytics/CrashReporter';
import useBankAccountsStyles from '../styles/useBankAccountsStyles';
import Bank from '../assets/Bank';
import ConnectBank from '../components/ConnectBank';
import MyBanksAccount from '../components/MyBankAccounts';

const BankAccountsScreen = () => {
  const [isBankLinked, setIsBankLinked] = useState(false);
  const {styles} = useBankAccountsStyles();

  return (
    <Content headerText="Bank Accounts">
      {isBankLinked ? <MyBanksAccount /> : <ConnectBank />}
      {/* <MyBanksAccount /> */}
    </Content>
  );
};

export default BankAccountsScreen;
