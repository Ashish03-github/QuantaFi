import {View, Text, FlatList} from 'react-native';
import React from 'react';
import {scale} from '../../../theme/scale';
import useBankAccountsStyles from '../styles/useBankAccountsStyles';
import Bank from '../assets/Bank';
import {Button} from '../../../components/common';
import BankAccountCard from './BankAccountCard';
import ConnectBank from './ConnectBank';
import {SCREEN_HEIGHT} from '../../../theme/layout';
import {InstitutionAccount} from '../types';

const MyBankAccounts: React.FC = () => {
  const {styles} = useBankAccountsStyles();
  return (
    <View style={{flex: 1}}>
      <BankHeadingSection />

      <BankAccountsList />

      <AddBankButton />
    </View>
  );
};

const BankHeadingSection = () => {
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

      <Text style={styles.connectedAccountsText}>Connected Banks</Text>
    </View>
  );
};

const BankAccountsList = () => {
  const accounts = [
    {
      itemId: 'y43qN3ybkjSa1qXJEEqPhGBMezmGdouyBwPLo',
      institutionName: 'Bank of America',
      institutionId: 'ins_127989',
      accounts: [
        {
          accountId: 'RzV3dV61wrTvwa6yKKa3cd8N716eqJfagXKva',
          name: 'Plaid Checking',
          type: 'depository',
          subtype: 'checking',
          mask: '0000',
          isActive: true,
          _id: '68dfc4fa780c0944988209c1',
        },
        {
          accountId: '6amlQm5BnzCmnrP7bbrLUnoWeJB9R8C8BbWo1',
          name: 'Plaid Saving',
          type: 'depository',
          subtype: 'savings',
          mask: '1111',
          isActive: true,
          _id: '68dfc4fa780c0944988209c2',
        },
        {
          accountId: 'X41P716wbaSzRnd5AAnNUQV8wlxGXBubmP4WP',
          name: 'Plaid Cash Management',
          type: 'depository',
          subtype: 'cash management',
          mask: '9002',
          isActive: true,
          _id: '68dfc4fa780c0944988209c3',
        },
      ],
      status: 'disconnected',
      lastSyncAt: '2025-10-06T12:51:44.368Z',
    },
    {
      itemId: 'GJaRem3daVCxlXwrAlWPuGGXenoarXs18Gxma',
      institutionName: 'Wells Fargo',
      institutionId: 'ins_127991',
      accounts: [
        {
          accountId: 'DJ34PvRB3ECxeD1lGeAmuooZwJLq1gf4elPM1',
          name: 'Plaid Checking',
          type: 'depository',
          subtype: 'checking',
          mask: '0000',
          isActive: true,
          _id: '68e3bc9e826bf4e0278453bf',
        },
        {
          accountId: 'VB8wb91q8zfjeLBMreZdhqq4m1KyzQhqk58rV',
          name: 'Plaid Saving',
          type: 'depository',
          subtype: 'savings',
          mask: '1111',
          isActive: true,
          _id: '68e3bc9e826bf4e0278453c0',
        },
        {
          accountId: 'wvBxWoAqB6ig1pzlq13EUaaQ5BpRy4HE9y78N',
          name: 'Plaid Cash Management',
          type: 'depository',
          subtype: 'cash management',
          mask: '9002',
          isActive: true,
          _id: '68e3bc9e826bf4e0278453c1',
        },
      ],
      status: 'active',
      lastSyncAt: '2025-10-06T12:57:02.979Z',
    },
    {
      itemId: '77WkWAeBKAIljPQnM55LhrPlpByjWWfg3rgxb',
      institutionName: 'Regions Bank',
      institutionId: 'ins_19',
      accounts: [
        {
          accountId: 'zpELEqb7eqI8rJD59zzWU5wX9KxAeoCeDnJvx',
          name: 'Plaid Checking',
          type: 'depository',
          subtype: 'checking',
          mask: '0000',
          isActive: true,
          _id: '68e4cc8c4a015a5960019d48',
        },
        {
          accountId: 'BEgXgxmQjxCWe6ZbVAAmiJn1bg3NBwikql6Kd',
          name: 'Plaid Saving',
          type: 'depository',
          subtype: 'savings',
          mask: '1111',
          isActive: true,
          _id: '68e4cc8c4a015a5960019d49',
        },
        {
          accountId: '34D5DgNqRgHwMaEq7GGKi4ZbJkxw3diWGxK1z',
          name: 'Plaid Cash Management',
          type: 'depository',
          subtype: 'cash management',
          mask: '9002',
          isActive: true,
          _id: '68e4cc8c4a015a5960019d4a',
        },
      ],
      status: 'active',
      lastSyncAt: '2025-10-07T08:17:16.046Z',
    },
    {
      itemId: 'JoBKNGXZlJhxo5p5xyr9u3oRz6JgophdQbQkP',
      institutionName: 'First Gingham Credit Union',
      institutionId: 'ins_109509',
      accounts: [
        {
          accountId: 'b7P9zan5kZT3K4y43VABUzdwAkq67WuNnz8Kv',
          name: 'Plaid Saving',
          type: 'depository',
          subtype: 'savings',
          mask: '1111',
          isActive: true,
          _id: '68e5041c4a015a5960019e5f',
        },
        {
          accountId: 'mE3BXex4RvtDRqyqDvakcWzPngdRE8uMeP6pw',
          name: 'Plaid Cash Management',
          type: 'depository',
          subtype: 'cash management',
          mask: '9002',
          isActive: true,
          _id: '68e5041c4a015a5960019e60',
        },
      ],
      status: 'active',
      lastSyncAt: '2025-10-07T12:14:20.713Z',
    },
    {
      itemId: 'gqg6ZX1RP9tGAG15RjwQFGQ7JrJqRWugEWN3X',
      institutionName: 'Tartan Bank',
      institutionId: 'ins_109511',
      accounts: [
        {
          accountId: 'DXeGjqQl17fXeXaLloPqULdL1PJ91gt3ojzdj',
          name: 'Plaid Checking',
          type: 'depository',
          subtype: 'checking',
          mask: '0000',
          isActive: true,
          _id: '68e621f64a015a596001a4f9',
        },
        {
          accountId: 'VJ3mGLKMa4twewNWM3nQfKNKzV1gzQt9VG6l7',
          name: 'Plaid Saving',
          type: 'depository',
          subtype: 'savings',
          mask: '1111',
          isActive: true,
          _id: '68e621f64a015a596001a4fa',
        },
        {
          accountId: 'wZP19lr4bECx1x6alnQjCpopyJB8y4iPpngKW',
          name: 'Plaid Cash Management',
          type: 'depository',
          subtype: 'cash management',
          mask: '9002',
          isActive: true,
          _id: '68e621f64a015a596001a4fb',
        },
      ],
      status: 'active',
      lastSyncAt: '2025-10-08T08:33:58.447Z',
    },
    {
      itemId: 'eEPDL69LGmhP8E16gpbBFrmgl1pogBFLPvbPV',
      institutionName: 'Chase',
      institutionId: 'ins_56',
      accounts: [
        {
          accountId: 'V4amBpMBjNTPQrK4mZNWFKqRBmVrdzf9BEKko',
          name: 'Plaid Checking',
          type: 'depository',
          subtype: 'checking',
          mask: '0000',
          isActive: true,
          _id: '68e623074a015a596001a500',
        },
      ],
      status: 'active',
      lastSyncAt: '2025-10-08T08:38:31.069Z',
    },
  ];

  const uniqueAccount = Array.from(
    new Map(accounts.map(account => [account.institutionId, account])).values(),
  );

  return (
    <View style={{flex: 0.86}}>
      {uniqueAccount.map(account => {
        return (
          <BankAccountCard
            itemId={account.itemId}
            institutionId={account.institutionId}
            institutionName={account.institutionName}
            accounts={account.accounts}
            lastSyncAt={account.lastSyncAt}
            status={account.status}
          />
        );
      })}
    </View>
  );
};

const AddBankButton = () => {
  const {styles} = useBankAccountsStyles();
  return (
    <View
      style={{
        flex: 0,
        // backgroundColor: 'red',
        // justifyContent: 'flex-start',
        paddingBottom: scale(15),
      }}>
      <Button
        onPress={() => {}}
        withGradient={false}
        label="Add Bank Account"
        textStyle={styles.saveButtonTextStyle}
        style={styles.saveButtonStyle}
      />
    </View>
  );
};

export default MyBankAccounts;
