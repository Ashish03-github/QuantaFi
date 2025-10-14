import {View, Text, TouchableOpacity} from 'react-native';
import React from 'react';
import useBankAccountsStyles from '../../styles/useBankAccountsStyles';
import Bank from '../../assets/Bank';
import {useTheme} from '../../../../hooks';

interface Account {
  name: string;
  subtype: string;
  mask: string;
  isActive?: boolean;
}

interface AccountItemProps {
  item: Account;
  onPress?: () => void;
}

const AccountItem: React.FC<AccountItemProps> = ({item, onPress}) => {
  const {styles} = useBankAccountsStyles();
  const {Colors} = useTheme();

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.9}>
      <View style={styles.bankContainer}>
        <View style={styles.bankIconContainer}>
          <View style={styles.bankIcon}>
            <Bank size={25} />
          </View>
        </View>
        <View
          style={[
            styles.bankDetailsContainer,
            styles.accountDetailsBankDetailsFlex,
          ]}>
          <Text numberOfLines={1} style={styles.bankNameText}>
            {item.name}
          </Text>
          <View style={styles.accountDetailsFlexRow}>
            <Text style={styles.transactionCategory}>{item.subtype} </Text>
            <Text
              numberOfLines={1}
              style={[
                styles.bankTypeText,
                item.isActive
                  ? styles.accountDetailsActiveGreen
                  : styles.accountDetailsActiveRed,
              ]}>
              {' '}
              {'\u25CF'} Active
            </Text>
          </View>
        </View>
        <View
          style={[
            styles.AccountAndAmountContainer,
            styles.accountDetailsAccountAmountFlex,
          ]}>
          <View style={styles.accountNumberContainer}>
            <Text style={styles.accountNumberText}>xxxx {item.mask}</Text>
          </View>
          <View style={styles.amountContainer}>
            <Text numberOfLines={1} style={styles.amountText}>
              $1200.00
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default AccountItem;

