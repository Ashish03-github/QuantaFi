import {View, Text, FlatList, ActivityIndicator} from 'react-native';
import React from 'react';
import {scale} from '../../../theme/scale';
import useBankAccountsStyles from '../styles/useBankAccountsStyles';
import {Button} from '../../../components/common';
import BankAccountCard from './BankAccountCard';
import ConnectBank from './ConnectBank';
import {InstitutionConnection} from '../types';
import {useGetBankAccounts} from '../hooks';
import usePlaidLinkController from '../controllers/usePlaidLinkController';
import {useTheme} from '../../../hooks';

const MyBankAccounts: React.FC = () => {
  const {styles} = useBankAccountsStyles();
  const {Colors} = useTheme();
  const {accounts, isFetchingAccounts} = useGetBankAccounts();
  const {linkBankAccount, isLoading: isLinking} = usePlaidLinkController();

  if (isFetchingAccounts && accounts.length === 0) {
    return (
      <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
        <ActivityIndicator size="large" color={Colors.primaryColor} />
        <Text style={[styles.subTextStyles, {marginTop: 10}]}>
          Loading bank accounts...
        </Text>
      </View>
    );
  }

  if (accounts.length === 0) {
    return <ConnectBank />;
  }

  return (
    <View style={{flex: 1}}>
      <BankHeadingSection accountCount={accounts.length} />

      <BankAccountsList accounts={accounts} />

      <AddBankButton onPress={linkBankAccount} isLoading={isLinking} />
    </View>
  );
};

const BankHeadingSection = ({accountCount}: {accountCount: number}) => {
  const {styles} = useBankAccountsStyles();
  return (
    <View
      style={{
        flex: 0.05,
        marginTop: scale(10),
      }}>
      <Text style={styles.headingText}>My Banks</Text>
      <Text style={styles.subTextStyles}>
        Manage and sync your bank account securely.
      </Text>

      <Text style={styles.connectedAccountsText}>
        Connected Banks ({accountCount})
      </Text>
    </View>
  );
};

const BankAccountsList = ({accounts}: {accounts: InstitutionConnection[]}) => {
  // Remove duplicate institutions (keep unique by institutionId)
  const uniqueAccounts = Array.from(
    new Map(accounts.map(account => [account.institutionId, account])).values(),
  );

  return (
    <View style={{flex: 0.86}}>
      {uniqueAccounts.map((account, index) => {
        return (
          <BankAccountCard
            key={account.itemId || index}
            status={account.status}
            itemId={account.itemId}
            accounts={account.accounts}
            lastSyncAt={account.lastSyncAt}
            institutionId={account.institutionId}
            institutionName={account.institutionName}
          />
        );
      })}
    </View>
  );
};

const AddBankButton = ({
  onPress,
  isLoading,
}: {
  onPress: () => void;
  isLoading: boolean;
}) => {
  const {styles} = useBankAccountsStyles();
  return (
    <View
      style={{
        paddingBottom: scale(15),
      }}>
      <Button
        onPress={onPress}
        withGradient={false}
        label={isLoading ? 'Connecting...' : 'Add Bank Account'}
        textStyle={styles.saveButtonTextStyle}
        style={styles.saveButtonStyle}
        disabled={isLoading}
      />
    </View>
  );
};

export default MyBankAccounts;
