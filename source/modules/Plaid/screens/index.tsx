import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Alert,
  RefreshControl,
  TouchableOpacity,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {Content} from '../../../components/common';
import {useTheme} from '../../../hooks';
import {FontSize} from '../../../theme/variables';
import {
  PlaidLinkButton,
  BankAccountList,
  ConnectionStatus,
} from '../components';
import {
  useBankAccounts,
  usePlaidConnection,
  useTotalBalance,
  useTransactions,
} from '../hooks';
import {usePlaidController} from '../controllers';
import {BankAccount} from '../types';

export const BankAccountsScreen: React.FC = () => {
  const navigation = useNavigation();
  const {Colors, Fonts, Layout} = useTheme();
  const [refreshing, setRefreshing] = useState(false);

  const {accounts, loading, error, fetchAccounts, disconnectAccount} =
    useBankAccounts();

  const {totalBalance, totalAvailableBalance} = useTotalBalance();
  const {refreshAccountData} = usePlaidController();

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: Colors.backgroundColor,
    },
    header: {
      backgroundColor: Colors.primaryColor,
      paddingHorizontal: 20,
      paddingVertical: 20,
      paddingTop: 40,
    },
    headerTitle: {
      fontSize: FontSize.large,
      fontWeight: 'bold',
      color: Colors.white,
      marginBottom: 8,
    },
    headerSubtitle: {
      fontSize: FontSize.small,
      color: Colors.white,
      opacity: 0.9,
    },
    balanceContainer: {
      backgroundColor: Colors.white,
      marginHorizontal: 16,
      marginTop: -20,
      borderRadius: 12,
      padding: 20,
      shadowColor: Colors.black,
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.1,
      shadowRadius: 3.84,
      elevation: 5,
    },
    balanceLabel: {
      fontSize: FontSize.small,
      color: Colors.grey,
      marginBottom: 4,
    },
    balanceAmount: {
      fontSize: FontSize.large,
      fontWeight: 'bold',
      color: Colors.white,
    },
    availableBalance: {
      fontSize: FontSize.mini,
      color: Colors.grey,
      marginTop: 4,
    },
    content: {
      flex: 1,
      paddingTop: 20,
    },
    sectionTitle: {
      fontSize: FontSize.regular,
      fontWeight: '600',
      color: Colors.white,
      marginHorizontal: 16,
      marginBottom: 12,
    },
    connectButton: {
      marginHorizontal: 16,
      marginBottom: 20,
    },
    emptyState: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 32,
    },
    emptyTitle: {
      fontSize: FontSize.regular,
      fontWeight: '600',
      color: Colors.white,
      marginBottom: 8,
      textAlign: 'center',
    },
    emptySubtitle: {
      fontSize: FontSize.small,
      color: Colors.grey,
      textAlign: 'center',
      marginBottom: 24,
    },
  });

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      await fetchAccounts();
    } finally {
      setRefreshing(false);
    }
  };

  const handleConnectAccount = () => {
    // Navigate to Plaid Link screen
    (navigation as any).navigate('PlaidLink');
  };

  const handleAccountPress = (account: BankAccount) => {
    // Navigate to account details
    (navigation as any).navigate('AccountDetails', {account});
  };

  const handleAccountDelete = async (accountId: string) => {
    try {
      await disconnectAccount(accountId);
    } catch (error) {
      // Error is handled in the controller
    }
  };

  const handleRefreshAccount = async (accountId: string) => {
    try {
      await refreshAccountData(accountId);
    } catch (error) {
      // Error is handled in the controller
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  return (
    <Content testID="bank-accounts-screen" containerPadding={0}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Bank Accounts</Text>
          <Text style={styles.headerSubtitle}>
            Manage your connected accounts
          </Text>
        </View>

        {/* Balance Card */}
        <View style={styles.balanceContainer}>
          <Text style={styles.balanceLabel}>Total Balance</Text>
          <Text style={styles.balanceAmount}>
            {formatCurrency(totalBalance)}
          </Text>
          <Text style={styles.availableBalance}>
            Available: {formatCurrency(totalAvailableBalance)}
          </Text>
        </View>

        {/* Content */}
        <ScrollView
          style={styles.content}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={handleRefresh}
              colors={[Colors.primaryColor]}
            />
          }>
          {accounts.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyTitle}>No Bank Accounts Connected</Text>
              <Text style={styles.emptySubtitle}>
                Connect your bank account to start tracking your finances
              </Text>
              <View style={styles.connectButton}>
                <PlaidLinkButton
                  onPress={handleConnectAccount}
                  title="Connect Your First Account"
                />
              </View>
            </View>
          ) : (
            <>
              <Text style={styles.sectionTitle}>Connected Accounts</Text>
              <BankAccountList
                accounts={accounts}
                onAccountPress={handleAccountPress}
                onAccountDelete={handleAccountDelete}
                loading={loading}
              />

              <View style={styles.connectButton}>
                <PlaidLinkButton
                  onPress={handleConnectAccount}
                  title="Connect Another Account"
                />
              </View>
            </>
          )}
        </ScrollView>
      </View>
    </Content>
  );
};
export const PlaidLinkScreen: React.FC = () => {
  const navigation = useNavigation();
  const {Colors, Fonts, Layout} = useTheme();
  const [isConnecting, setIsConnecting] = useState(false);

  const {connectBankAccount} = usePlaidConnection();
  const {openPlaidLink, handlePlaidLinkSuccess, handlePlaidLinkExit} =
    usePlaidController();

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: Colors.backgroundColor,
    },
    content: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 32,
    },
    title: {
      fontSize: FontSize.large,
      fontWeight: 'bold',
      color: Colors.white,
      textAlign: 'center',
      marginBottom: 16,
    },
    subtitle: {
      fontSize: FontSize.small,
      color: Colors.grey,
      textAlign: 'center',
      marginBottom: 32,
      lineHeight: 22,
    },
    buttonContainer: {
      width: '100%',
      marginBottom: 20,
    },
    backButton: {
      position: 'absolute',
      top: 50,
      left: 20,
      zIndex: 1,
    },
    backButtonText: {
      fontSize: FontSize.small,
      color: Colors.primaryColor,
      fontWeight: '500',
    },
  });

  const handleConnect = async () => {
    setIsConnecting(true);
    try {
      // Use the real Plaid Link implementation
      await openPlaidLink();
      navigation.goBack();
    } catch (error) {
      console.error('Error opening Plaid Link:', error);
    } finally {
      setIsConnecting(false);
    }
  };

  const handleBack = () => {
    navigation.goBack();
  };

  return (
    <Content testID="plaid-link-screen" containerPadding={0}>
      <View style={styles.container}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>

        <View style={styles.content}>
          <Text style={styles.title}>Connect Bank Account</Text>
          <Text style={styles.subtitle}>
            Securely connect your bank account to automatically track your
            transactions and balances.
          </Text>

          <View style={styles.buttonContainer}>
            <PlaidLinkButton
              onPress={handleConnect}
              loading={isConnecting}
              disabled={isConnecting}
              title={isConnecting ? 'Connecting...' : 'Connect Account'}
            />
          </View>
        </View>
      </View>
    </Content>
  );
};

export const AccountDetailsScreen: React.FC<{
  route: {params: {account: BankAccount}};
}> = ({route}) => {
  const {account} = route.params;
  const navigation = useNavigation();
  const {Colors, Fonts, Layout} = useTheme();
  const [refreshing, setRefreshing] = useState(false);

  const {transactions, loading, fetchTransactions} = useTransactions(
    account.accountId,
  );

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: Colors.backgroundColor,
    },
    header: {
      backgroundColor: Colors.primaryColor,
      paddingHorizontal: 20,
      paddingVertical: 20,
      paddingTop: 40,
    },
    headerTitle: {
      fontSize: FontSize.regular,
      fontWeight: '600',
      color: Colors.white,
      marginBottom: 4,
    },
    headerSubtitle: {
      fontSize: FontSize.small,
      color: Colors.white,
      opacity: 0.9,
    },
    accountInfo: {
      backgroundColor: Colors.white,
      marginHorizontal: 16,
      marginTop: -20,
      borderRadius: 12,
      padding: 20,
      shadowColor: Colors.black,
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.1,
      shadowRadius: 3.84,
      elevation: 5,
    },
    accountName: {
      fontSize: FontSize.regular,
      fontWeight: '600',
      color: Colors.white,
      marginBottom: 4,
    },
    accountDetails: {
      fontSize: FontSize.small,
      color: Colors.grey,
    },
    content: {
      flex: 1,
      paddingTop: 20,
    },
    sectionTitle: {
      fontSize: FontSize.regular,
      fontWeight: '600',
      color: Colors.white,
      marginHorizontal: 16,
      marginBottom: 12,
    },
    backButton: {
      position: 'absolute',
      top: 50,
      left: 20,
      zIndex: 1,
    },
    backButtonText: {
      fontSize: FontSize.small,
      color: Colors.white,
      fontWeight: '500',
    },
  });

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      await fetchTransactions();
    } finally {
      setRefreshing(false);
    }
  };

  const handleBack = () => {
    navigation.goBack();
  };

  return (
    <Content testID="account-details-screen" containerPadding={0}>
      <View style={styles.container}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Account Details</Text>
          <Text style={styles.headerSubtitle}>{account.institutionName}</Text>
        </View>

        {/* Account Info */}
        <View style={styles.accountInfo}>
          <Text style={styles.accountName}>{account.name}</Text>
          <Text style={styles.accountDetails}>
            {account.type} • {account.subtype} • ****{account.mask}
          </Text>
        </View>

        {/* Content */}
        <ScrollView
          style={styles.content}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={handleRefresh}
              colors={[Colors.primaryColor]}
            />
          }>
          <Text style={styles.sectionTitle}>Recent Transactions</Text>
          {/* Transaction list would go here */}
        </ScrollView>
      </View>
    </Content>
  );
};

export default {
  BankAccountsScreen,
  PlaidLinkScreen,
  AccountDetailsScreen,
};
