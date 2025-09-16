import {View, Text, ActivityIndicator, StyleSheet} from 'react-native';
import React from 'react';
import BankAccountCard from './BankAccountCard';
import {useTheme} from '../../../hooks';
import {BankAccount} from '../types';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../../theme/theme.type';

const BankAccountList: React.FC<{
  accounts: BankAccount[];
  onAccountPress?: (account: BankAccount) => void;
  onAccountDelete?: (accountId: string) => void;
  loading?: boolean;
  emptyMessage?: string;
}> = ({
  accounts,
  onAccountPress,
  onAccountDelete,
  loading = false,
  emptyMessage = 'No bank accounts connected',
}) => {
  const {Colors, Fonts, Layout} = useTheme();

  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Colors.primaryColor} />
        <Text style={styles.emptyText}>Loading accounts...</Text>
      </View>
    );
  }

  if (accounts.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>{emptyMessage}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {accounts.map(account => (
        <BankAccountCard
          key={account.id}
          account={account}
          onPress={() => onAccountPress?.(account)}
          onDelete={() => onAccountDelete?.(account.id)}
        />
      ))}
    </View>
  );
};

const stylesFn = (
  Colors: ThemeColors,
  Fonts: ThemeFonts,
  Layout: ThemeLayout,
) =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    emptyContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding: 32,
    },
    emptyText: {
      ...Fonts.sz14,
      color: Colors.grey,
      textAlign: 'center',
      marginTop: 16,
    },
    loadingContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding: 32,
    },
  });

export default BankAccountList;
