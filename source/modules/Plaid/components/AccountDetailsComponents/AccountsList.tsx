import React, {useState, useEffect} from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {BankOff} from '../../assets';
import {useTheme} from '../../../../hooks';
import {scale, verticalScale} from '../../../../theme/scale';
import {
  ThemeColors,
  ThemeFonts,
  ThemeLayout,
} from '../../../../theme/theme.type';
import {
  InstitutionAccount,
  AccountBalance,
  InstitutionAccountWithBalance,
} from '../../types';
import AccountCard from './AccountCard';

interface AccountsListProps {
  accounts?: InstitutionAccountWithBalance[];
  balancesLoading: boolean;
  itemId?: string;
  showPinIcon?: boolean;
}

const AccountsList: React.FC<AccountsListProps> = ({
  accounts,
  balancesLoading,
  itemId,
  showPinIcon = true,
}) => {
  // Manage accounts state locally for instant updates
  const [localAccounts, setLocalAccounts] = useState<InstitutionAccountWithBalance[] | undefined>(accounts);

  // Update local accounts when prop changes
  useEffect(() => {
    if (accounts) {
      setLocalAccounts(accounts);
    }
  }, [accounts]);

  // Handle pin status change
  const handlePinStatusChange = (accountId: string, pinAccount: boolean) => {
    setLocalAccounts(prevAccounts =>
      prevAccounts?.map(acc =>
        acc.accountId === accountId ? {...acc, pinAccount} : acc,
      ),
    );
  };

  // Use local accounts for rendering (fallback to accounts prop if localAccounts is undefined)
  const displayAccounts = localAccounts ?? accounts;
  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  // console.log('AccountsList accounts:', accounts);

  if (!displayAccounts || displayAccounts.length === 0) {
    return (
      <View style={styles.accountsListSection}>
        <View style={styles.simpleHeader}>
          <Text style={styles.simpleHeaderTitle}>Connected Accounts</Text>
        </View>

        <View style={styles.emptyAccountsState}>
          <BankOff size={30} color={Colors.textGrey} />
          <Text style={styles.emptyStateText}>No accounts connected</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.accountsListSection}>
      <View style={styles.simpleHeader}>
        <Text style={styles.simpleHeaderTitle}>Connected Accounts</Text>
        <View style={styles.simpleCountBadge}>
          <Text style={styles.simpleCountText}>{displayAccounts.length}</Text>
        </View>
      </View>

      {displayAccounts.map((account, index) => (
        <AccountCard
          account={account}
          isLoading={balancesLoading}
          itemId={itemId}
          showPinIcon={showPinIcon}
          onPinStatusChange={handlePinStatusChange}
          key={account.accountId || index}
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
    accountsListSection: {
      marginHorizontal: scale(16),
      marginTop: verticalScale(20),
    },
    simpleHeader: {
      ...Layout.row,
      ...Layout.alignItemsCenter,
      ...Layout.justifyContentBetween,
      marginBottom: verticalScale(12),
    },
    simpleHeaderTitle: {
      ...Fonts.sz12,
      ...Fonts.font600,
      color: Colors.white,
    },
    simpleCountBadge: {
      width: scale(24),
      height: scale(24),
      borderRadius: scale(12),
      backgroundColor: 'rgba(136, 225, 250, 0.2)',
      ...Layout.justifyContentCenter,
      ...Layout.alignItemsCenter,
    },
    simpleCountText: {
      ...Fonts.sz12,
      ...Fonts.font600,
      color: Colors.primaryColor,
    },
    emptyAccountsState: {
      ...Layout.alignItemsCenter,
      ...Layout.justifyContentCenter,
      paddingVertical: verticalScale(100),
    },
    emptyStateText: {
      ...Fonts.sz10,
      ...Fonts.font400,
      color: Colors.textGrey,
      marginTop: verticalScale(12),
    },
  });

export default AccountsList;
