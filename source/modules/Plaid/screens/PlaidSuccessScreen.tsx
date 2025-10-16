import React, {useState, useEffect} from 'react';
import {View, Text, ScrollView} from 'react-native';
import {Content, Button} from '../../../components/common';
import useBankAccountsStyles from '../styles/useBankAccountsStyles';
import {useNavigation} from '@react-navigation/native';
import {DrawerNavigation} from '../../../navigation';
import {
  CheckCircle,
  Bank,
  CalendarCheck,
  CashMultiple,
  ShieldCheck,
} from '../assets';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {useTheme} from '../../../hooks';
import ImportProgressBottomSheet from '../components/ImportProgressBottomSheet';
import useHistoricalImport from '../hooks/useHistoricalImport';
import {LinkSuccess} from 'react-native-plaid-link-sdk';

interface Account {
  id: string;
  name: string;
  type: string;
  subtype: string;
  mask: string;
  currentBalance?: number;
}

interface Transaction {
  id: string;
  name: string;
  amount: number;
  date: string;
  category?: string;
}

type PlaidSuccessProps = {
  data?: LinkSuccess;
  onGoBack?: () => void | Promise<void>;
};

const PlaidSuccessScreen: React.FC<PlaidSuccessProps> = ({data, onGoBack}) => {
  const {styles} = useBankAccountsStyles();
  const {Colors} = useTheme();
  const navigation = useNavigation<DrawerNavigation>();

  const institutionName = data?.metadata?.institution?.name || 'Your bank';
  const accountsCount = data?.metadata?.accounts.length || 1;
  const accounts = data?.metadata?.accounts || [];
  const totalBalance = 50000;
  const connectionDate = new Date().toLocaleDateString();

  // Historical Import State
  const [showImportSheet, setShowImportSheet] = useState(false);
  const {startImport, progress, isImporting} = useHistoricalImport();

  // Auto-trigger historical import on mount (optional)
  // useEffect(() => {
  //   const itemId = route?.params?.itemId; // You'll need to pass this from connection
  //   if (itemId) {
  //     setShowImportSheet(true);
  //     startImport({
  //       itemId,
  //       startDate: new Date(Date.now() - 180 * 24 * 60 * 60 * 1000).toISOString(), // 6 months ago
  //       endDate: new Date().toISOString(),
  //     });
  //   }
  // }, []);

  const handleViewAccounts = () => {
    navigation.navigate('BankAccounts');
  };

  const handleGoBack = () => {
    if (onGoBack) {
      onGoBack();
    } else {
      navigation.goBack();
    }
  };

  const handleImportComplete = () => {
    setShowImportSheet(false);
    handleViewAccounts();
  };

  const formatCurrency = (amount?: number) => {
    if (amount === undefined) return 'N/A';
    return `$${Math.abs(amount).toFixed(2)}`;
  };

  const getAccountIcon = (type: string) => {
    switch (type.toLowerCase()) {
      case 'checking':
        return 'checkbook';
      case 'savings':
        return 'piggy-bank';
      case 'credit':
        return 'credit-card';
      case 'investment':
        return 'chart-line';
      default:
        return 'bank';
    }
  };

  return (
    <ScrollView
      style={styles.statusScreenContainer}
      showsVerticalScrollIndicator={false}>
      <View style={styles.statusIconContainer}>
        <View
          style={[
            styles.statusIconBackground,
            {backgroundColor: Colors.darkGreen},
          ]}>
          <CheckCircle size={80} color={Colors.green} />
        </View>
      </View>

      <View style={styles.statusContentContainer}>
        <Text style={styles.statusTitleText}>Bank Connected Successfully!</Text>

        <Text style={styles.statusMessageText}>
          {institutionName} has been securely linked to your account via Plaid.
        </Text>

        <View style={styles.statusDetailsBox}>
          <View style={styles.statusDetailRow}>
            <Bank size={16} color={Colors.primaryColor} />
            <Text style={styles.statusDetailLabel}>Institution:</Text>
            <Text style={styles.statusDetailValue}>{institutionName}</Text>
          </View>

          <View style={styles.statusDetailRow}>
            <CalendarCheck size={16} color={Colors.primaryColor} />
            <Text style={styles.statusDetailLabel}>Connected On:</Text>
            <Text style={styles.statusDetailValue}>{connectionDate}</Text>
          </View>

          <View style={styles.statusDetailRow}>
            <MaterialCommunityIcons
              name="credit-card-multiple"
              size={16}
              color={Colors.primaryColor}
            />
            <Text style={styles.statusDetailLabel}>Accounts Linked:</Text>
            <Text style={styles.statusDetailValue}>
              {accountsCount} {accountsCount === 1 ? 'account' : 'accounts'}
            </Text>
          </View>

          {totalBalance !== undefined && (
            <View style={styles.statusDetailRow}>
              <CashMultiple size={16} color={Colors.green} />
              <Text style={styles.statusDetailLabel}>Total Balance:</Text>
              <Text style={[styles.statusDetailValue, {color: Colors.green}]}>
                {formatCurrency(totalBalance)}
              </Text>
            </View>
          )}
        </View>

        {/* Imported Accounts Preview */}
        {/* {true && (
                  <View style={styles.importedDataContainer}>
                    <Text style={styles.importedDataTitle}>Imported Accounts</Text>
    
                    {accounts.slice(0, 3).map((account, index) => (
                      <View
                        key={account.itemId || index}
                        style={styles.importedAccountItem}>
                        <View style={styles.importedAccountIcon}>
                          <Icon
                            name={getAccountIcon(
                              account.accounts[0].subtype ||
                                account.accounts[0].type,
                            )}
                            size={24}
                            color={Colors.primaryColor}
                          />
                        </View>
                        <View style={styles.importedAccountDetails}>
                          <Text style={styles.importedAccountName}>
                            {account.accounts[0].name}
                          </Text>
                          <Text style={styles.importedAccountType}>
                            {account.accounts[0].subtype ||
                              account.accounts[0].type}{' '}
                            {account.accounts[0].mask
                              ? `••••${account.accounts[0].mask}`
                              : ''}
                          </Text>
                        </View>
                        {account.accounts[0] !== undefined && (
                          <Text style={styles.importedAccountBalance}>
                            {formatCurrency(50000)}
                          </Text>
                        )}
                      </View>
                    ))}
                    {44 > 3 && (
                      <Text style={styles.moreItemsText}>
                        +{accounts.length - 3} more{' '}
                        {accounts.length - 3 === 1 ? 'account' : 'accounts'}
                      </Text>
                    )}
                  </View>
                )} */}

        {/* Recent Transactions Preview */}
        {/* {recentTransactions.length > 0 && (
                  <View style={styles.importedDataContainer}>
                    <Text style={styles.importedDataTitle}>
                      Recent Transactions
                    </Text>
                    {recentTransactions.slice(0, 5).map((transaction, index) => (
                      <View
                        key={transaction.id || index}
                        style={styles.importedTransactionItem}>
                        <View style={styles.importedTransactionLeft}>
                          <Text style={styles.importedTransactionName}>
                            {transaction.name}
                          </Text>
                          <Text style={styles.importedTransactionDate}>
                            {transaction.date}
                            {transaction.category && ` • ${transaction.category}`}
                          </Text>
                        </View>
                        <Text
                          style={[
                            styles.importedTransactionAmount,
                            {
                              color:
                                transaction.amount < 0
                                  ? Colors.green
                                  : Colors.lightRed,
                            },
                          ]}>
                          {transaction.amount < 0 ? '+' : '-'}
                          {formatCurrency(transaction.amount)}
                        </Text>
                      </View>
                    ))}
                    {recentTransactions.length > 5 && (
                      <Text style={styles.moreItemsText}>
                        +{recentTransactions.length - 5} more transactions
                      </Text>
                    )}
                  </View>
                )} */}

        <View style={styles.securityBadgeContainer}>
          <ShieldCheck size={16} color={Colors.green} />
          <Text style={styles.securityBadgeText}>
            256-bit encryption • Bank-level security • Data never stored
          </Text>
        </View>
      </View>

      <View style={styles.statusButtonsContainer}>
        <Button
          label="Continue"
          withGradient={true}
          onPress={handleGoBack}
          textStyle={styles.statusButtonTextStyle}
          style={styles.statusPrimaryButton}
        />

        {/* <Button
          label="Go to Dashboard"
          withGradient={false}
          onPress={handleGoHome}
          textStyle={styles.statusSecondaryButtonTextStyle}
          style={styles.statusSecondaryButton}
        /> */}
      </View>
    </ScrollView>
  );
};

export default PlaidSuccessScreen;
