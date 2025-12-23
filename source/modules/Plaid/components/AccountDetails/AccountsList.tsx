import {View, Text, FlatList} from 'react-native';
import React from 'react';
import useBankAccountsStyles from '../../styles/useBankAccountsStyles';
import AccountItem from './AccountItem';
import InstitutionHeader from './InstitutionHeader';
import {RouteProp, useRoute} from '@react-navigation/native';
import {InstitutionConnection, InstitutionAccount} from '../../types';

interface AccountsListProps {
  accounts?: InstitutionAccount[];
  onAccountPress?: (account: InstitutionAccount) => void;
}

const AccountsList: React.FC<AccountsListProps> = ({
  accounts,
  onAccountPress,
}) => {
  const {styles} = useBankAccountsStyles();
  const route: RouteProp<{params: {data?: InstitutionConnection}}, 'params'> =
    useRoute();
  const {data} = route.params;

  return (
    <View style={styles.accountsListContainer}>
      <InstitutionHeader data={data} />

      <Text
        style={[
          styles.connectedAccountsText,
          styles.accountsHeaderTextContainer,
        ]}>
        Accounts
      </Text>
      <FlatList
        data={accounts}
        showsVerticalScrollIndicator={false}
        keyExtractor={(item, index) => `${item.mask}-${index}`}
        renderItem={({item}) => (
          <AccountItem item={item} onPress={() => onAccountPress?.(item)} />
        )}
      />
    </View>
  );
};

export default AccountsList;
