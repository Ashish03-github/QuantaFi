/**
 * AccountDetailsScreen (Refactored)
 * Displays detailed information about a connected bank institution
 * Includes accounts list, transactions, sync status, and import functionality
 */

import {
  View,
  ScrollView,
  Animated,
  Alert,
  TouchableOpacity,
  Text,
} from 'react-native';
import React, {useState, useRef, useEffect} from 'react';
import {Content} from '../../../components/common';
import {InstitutionConnection, HistoricalImportRequest} from '../types';
import {
  RouteProp,
  useRoute,
  useNavigation,
  useFocusEffect,
} from '@react-navigation/native';
import {DrawerNavigation} from '../../../navigation';
import useBankAccountsStyles from '../styles/useBankAccountsStyles';
import {
  InstitutionHeader,
  TransactionsList,
  ImportProgressBottomSheet,
} from '../components';
import {
  useManualSync,
  useReconnectBank,
  useHistoricalImport,
  useAccountBalances,
  useGetInstitutionAccounts,
  useDisconnectBankAccount,
} from '../hooks';
import {usePlaidReconnectController} from '../controllers';
import LinearGradient from 'react-native-linear-gradient';
import {useTheme} from '../../../hooks';
import {scale} from '../../../theme/scale';
import {
  ReconnectionBanner,
  AccountsList,
  AccountsLoadingState,
  MonthSelectionSheet,
} from './AccountDetailsComponents';
import {BankOff} from '../assets';

const AccountDetailsScreen: React.FC = () => {
  const route: RouteProp<{params: {data?: InstitutionConnection}}, 'params'> =
    useRoute();
  const {data} = route.params;
  const navigation = useNavigation<DrawerNavigation>();
  const {styles} = useBankAccountsStyles();
  const {Colors} = useTheme();

  // State management
  const [showImportSheet, setShowImportSheet] = useState(false);
  const [showMonthSelection, setShowMonthSelection] = useState(false);
  const [reconnectDismissed, setReconnectDismissed] = useState(false);

  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  // Hooks
  const {syncAccount, isSyncing} = useManualSync();
  const {initiateReconnection} = useReconnectBank();
  const {
    startImport,
    cancelImport,
    progress: importProgress,
  } = useHistoricalImport();

  // Reconnect functionality
  const {
    initiateReconnection: initiateReconnectionWithController,
    isReconnecting,
    isReconnectionSuccess,
    resetReconnection,
  } = usePlaidReconnectController();

  const {
    accounts: BankAccountsWithBalence,
    isFetchingAccounts,
    fetchAccounts: fetchInstitutionAccounts,
  } = useGetInstitutionAccounts(data?.itemId);

  const {disconnectBankAccount, isDisconnectionInProgress} =
    useDisconnectBankAccount(data?.itemId);

  // Determine if reconnection is needed
  const requiresReconnection =
    data?.status === 'disconnected' ||
    data?.status === 'error' ||
    data?.status === 'expired';

  // Handle reconnection
  const handleReconnect = async (
    itemId: string,
    institutionId: string,
    institutionName: string,
  ) => {
    try {
      const result = await initiateReconnectionWithController(
        itemId,
        institutionId,
        institutionName,
      );
      if (result) {
        // The usePlaidReconnectController will automatically:
        // 1. Mark reconnection as complete
        // 2. Sync data for the reconnected institution
        // 3. Refresh accounts list via fetchAccounts()
        await fetchInstitutionAccounts();
      } else {
        console.log(`❌ [${institutionName}] Reconnection failed to initiate`);
      }
    } catch (error: any) {
      console.error(`❌ [${institutionName}] Reconnection error:`, error);
    }
  };

  // Entrance animations
  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.spring(slideAnim, {
        toValue: 0,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, slideAnim]);

  // Refresh institution accounts when screen comes into focus (useful after reconnection)
  useFocusEffect(
    React.useCallback(() => {
      if (data?.itemId) {
        fetchInstitutionAccounts();
      }
    }, []),
  );

  // Reset reconnection state when accounts change (after successful reconnection)
  useEffect(() => {
    if (
      BankAccountsWithBalence &&
      BankAccountsWithBalence.length > 0 &&
      isReconnectionSuccess
    ) {
      // Reset reconnection success state after a brief delay to allow UI feedback
      setTimeout(() => {
        resetReconnection();
      }, 3000);
    }
  }, [BankAccountsWithBalence, isReconnectionSuccess, resetReconnection]);

  // Sync loading animation
  useEffect(() => {
    if (isSyncing) {
      Animated.loop(
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ).start();
    }
  }, [isSyncing, fadeAnim]);

  // Event Handlers
  // const handleReconnect = async () => {
  //   if (!data?.itemId || !data?.institutionId) return;
  //   await initiateReconnection(data.itemId, data.institutionId);
  // };

  // const handleDismissReconnect = () => {
  //   setReconnectDismissed(true);
  // };

  // const handleStartImport = async (months: number) => {
  //   if (!data?.itemId) return;

  //   const endDate = new Date();
  //   const startDate = new Date();
  //   startDate.setMonth(startDate.getMonth() - months);

  //   const importRequest: HistoricalImportRequest = {
  //     itemId: data.itemId,
  //     startDate: startDate.toISOString(),
  //     endDate: endDate.toISOString(),
  //     accountIds: data.accounts?.map(acc => acc.accountId),
  //   };

  //   setShowMonthSelection(false);
  //   setShowImportSheet(true);
  //   await startImport(importRequest);
  // };

  // const handleImportComplete = () => {
  //   setShowImportSheet(false);
  //   console.log('Import completed, refresh transactions');
  // };

  const handleViewAllTransactions = () => {
    navigation.navigate('AllTransactions', {
      itemId: data?.itemId,
      institutionName: data?.institutionName,
      useMockData: false,
    });
  };

  const handleDisconnect = () => {
    Alert.alert(
      'Disconnect Bank Account',
      `Are you sure you want to disconnect ${data?.institutionName}? This will remove all linked accounts and stop syncing transactions.`,
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Disconnect',
          style: 'destructive',
          onPress: async () => {
            const result = await disconnectBankAccount(data?.itemId);
            if (result?.success) {
              // Navigate back to bank accounts list after successful disconnect
              setTimeout(() => {
                navigation.goBack();
              }, 1000);
            }
          },
        },
      ],
    );
  };

  return (
    <Content containerPadding={1} headerText="Account Details">
      <Animated.ScrollView
        style={[
          styles.accountDetailsContainer,
          {opacity: fadeAnim, transform: [{translateY: slideAnim}]},
        ]}
        showsVerticalScrollIndicator={false}>
        {/* Institution Details Card */}
        <View style={styles.modernCard}>
          <LinearGradient
            colors={[Colors.backgroundColor2, Colors.backgroundColor]}
            start={{x: 0, y: 0}}
            end={{x: 1, y: 1}}
            style={styles.gradientCard}>
            <InstitutionHeader
              data={data}
              handleReconnect={handleReconnect}
              isReconnecting={isReconnecting}
              isReconnectionSuccess={isReconnectionSuccess}
            />
          </LinearGradient>
        </View>

        {isFetchingAccounts &&
        (!BankAccountsWithBalence || BankAccountsWithBalence.length === 0) ? (
          <AccountsLoadingState />
        ) : (
          <AccountsList
            accounts={BankAccountsWithBalence}
            // getBalanceForAccount={getBalanceForAccount}
            balancesLoading={isFetchingAccounts}
          />
        )}

        {/* Transactions Section */}
        <View style={[styles.modernCard, styles.lastCard]}>
          <TransactionsList
            maxTransactions={5}
            itemId={data?.itemId}
            onViewAllPress={handleViewAllTransactions}
          />
        </View>

        {/* Disconnect Button */}
        <View style={styles.disconnectButtonContainer}>
          <TouchableOpacity
            style={[
              styles.disconnectButton,
              isDisconnectionInProgress && styles.disconnectButtonDisabled,
            ]}
            onPress={handleDisconnect}
            disabled={isDisconnectionInProgress}
            activeOpacity={0.7}>
            <BankOff size={18} color={Colors.lightRed} />
            <Text style={styles.disconnectButtonText}>
              {data?.status === 'disconnected'
                ? 'Reconnect Bank'
                : isDisconnectionInProgress
                ? 'Disconnecting...'
                : 'Remove Bank'}
            </Text>
          </TouchableOpacity>
        </View>
      </Animated.ScrollView>
    </Content>
  );
};

export default AccountDetailsScreen;
