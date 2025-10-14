import {View, Text, TouchableOpacity, Alert, StyleSheet} from 'react-native';
import React from 'react';
import {useTheme} from '../../../hooks';
import {
  BankAccountCardProps,
  InstitutionAccount,
  InstitutionConnection,
} from '../types';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../../theme/theme.type';
import {scale} from '../../../theme/scale';
import useBankAccountsStyles from '../styles/useBankAccountsStyles';
import {Button} from '../../../components/common';
import Bank from '../assets/Bank';
import {formatDate} from '../../Bills/components';
import {useNavigation} from '@react-navigation/native';
import {DrawerNavigation} from '../../../navigation';

const BankAccountCard: React.FC<InstitutionConnection> = ({
  itemId,
  institutionId,
  institutionName,
  accounts,
  lastSyncAt,
  status,
}) => {
  const {Colors} = useTheme();
  const {styles} = useBankAccountsStyles();
  const navigation = useNavigation<DrawerNavigation>();
  const isActive = status === 'active' ? true : false;
  const data = {
    itemId,
    institutionId,
    institutionName,
    accounts,
    lastSyncAt,
    status,
  };

  // const handleDelete = () => {
  //   Alert.alert(
  //     'Delete Account',
  //     `Are you sure you want to delete ${account.name}?`,
  //     [
  //       {text: 'Cancel', style: 'cancel'},
  //       {text: 'Delete', style: 'destructive', onPress: onDelete},
  //     ],
  //   );
  // };

  return (
    <TouchableOpacity
      onPress={() => navigation.navigate('AccountDetails', {data})}
      activeOpacity={0.7}>
      <View style={styles.bankContainer}>
        <View style={styles.bankIconContainer}>
          <View style={styles.bankIcon}>
            <Bank
              size={25}
              iconName={isActive ? 'bank-check' : 'bank-remove'}
              color={isActive ? Colors.green : Colors.lightRed}
            />
          </View>
        </View>
        <View style={styles.bankDetailsContainer}>
          <Text numberOfLines={1} style={styles.bankNameText}>
            {/* Bank Of America */}
            {institutionName}
          </Text>
          <Text
            numberOfLines={1}
            style={[
              styles.bankTypeText,
              isActive ? {color: Colors.green} : {color: Colors.lightRed},
            ]}>
            {'\u25CF'} {status}
          </Text>
        </View>
        <View style={styles.AccountAndAmountContainer}>
          <View style={styles.accountNumberContainer}>
            <Text style={styles.accountNumberText}>Last sync</Text>
          </View>
          <View style={styles.amountContainer}>
            <Text numberOfLines={1} style={styles.amountText}>
              {/* {new Date(lastSyncAt).toLocaleDateString()} */}
              {formatDate(lastSyncAt)}
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default BankAccountCard;
