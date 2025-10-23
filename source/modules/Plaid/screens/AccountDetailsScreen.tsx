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
import React, {useState, useRef, useEffect, useCallback} from 'react';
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
  useSyncData,
  useGetStatus,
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
  const [institutionData, setInstitutionData] = useState(data);

  // Update institutionData when route params change
  useEffect(() => {
    if (data) {
      setInstitutionData(data);
    }
  }, [data?.itemId, data?.institutionName, data?.institutionId]);

  // Sync state management
  const [showSyncIndicator, setShowSyncIndicator] = useState(false);
  const [syncStartTime, setSyncStartTime] = useState<number | null>(null);
  const [syncCompletedAt, setSyncCompletedAt] = useState<number | null>(null);
  const [lastSyncTime, setLastSyncTime] = useState<number | null>(
    data?.lastSyncAt ? new Date(data.lastSyncAt).getTime() : null,
  );
  const [, forceUpdate] = useState({});

  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  // Hooks
  const {syncAccount, isSyncing} = useManualSync();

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

  // Sync functionality
  const {syncData, isSyncLoading, syncError} = useSyncData();
  const {
    importStatus,
    isPolling,
    startPolling,
    stopPolling,
    getSyncStatus: fetchSyncStatus,
  } = useGetStatus({
    itemId: data?.itemId,
    autoStart: false,
    pollingInterval: 3000,
  });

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
      console.log('🎯 AccountDetailsScreen focused with data:', data);
      if (data?.itemId) {
        fetchInstitutionAccounts();
      }
      // Update institutionData when screen comes into focus
      if (data) {
        setInstitutionData(data);
      }
    }, [data?.itemId, data?.institutionName]),
  );

  // Handle sync completion
  const handleSyncComplete = useCallback(
    (lastSyncAt: string) => {
      // Update the institution data with the new sync time
      setInstitutionData(prevData => {
        if (!prevData) return prevData;
        return {
          ...prevData,
          lastSyncAt,
        };
      });

      // Track the actual sync completion time for cooldown logic
      const syncTime = new Date(lastSyncAt).getTime();
      setLastSyncTime(syncTime);

      // Force a re-render to ensure UI updates immediately
      forceUpdate({});

      // Also refresh the accounts to get updated data
      fetchInstitutionAccounts();
    },
    [fetchInstitutionAccounts],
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

  // Handle sync completion
  useEffect(() => {
    if (
      importStatus?.status === 'completed' ||
      importStatus?.status === 'failed'
    ) {
      stopPolling();

      if (importStatus.status === 'completed') {
        setSyncCompletedAt(Date.now());

        // Immediately update last sync timestamp from API response
        if (importStatus.completedAt) {
          handleSyncComplete(importStatus.completedAt);
        }

        const tenMinutes = 10 * 60 * 1000;
        const hideTimeout = setTimeout(() => {
          setShowSyncIndicator(false);
          setSyncStartTime(null);
          setSyncCompletedAt(null);
        }, tenMinutes);

        return () => {
          clearTimeout(hideTimeout);
        };
      } else {
        setTimeout(() => {
          setShowSyncIndicator(false);
          setSyncStartTime(null);
        }, 2000);
      }
    }
  }, [
    importStatus?.status,
    stopPolling,
    data?.institutionName,
    importStatus?.processedTransactions,
    importStatus?.totalTransactions,
    handleSyncComplete,
  ]);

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

  // Periodic check to update sync status when cooldown expires
  useEffect(() => {
    if (!lastSyncTime) return;

    const checkCooldown = () => {
      const now = Date.now();
      const tenMinutes = 10 * 60 * 1000;
      const timeSinceLastSync = now - lastSyncTime;

      if (timeSinceLastSync >= tenMinutes) {
        // Cooldown expired, force re-render to show sync button
        forceUpdate({});
      }
    };

    // Check immediately
    checkCooldown();

    // Set up interval to check every minute
    const interval = setInterval(checkCooldown, 60000);

    return () => clearInterval(interval);
  }, [lastSyncTime, forceUpdate]);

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

  // Handle sync button press
  const handleSync = async (e: any) => {
    e?.stopPropagation?.();
    if (!data?.itemId || !data?.institutionName) return;

    setShowSyncIndicator(true);
    setSyncStartTime(Date.now());

    // Optimistically update the sync time immediately
    const currentTime = new Date().toISOString();
    const currentTimeMs = Date.now();
    setInstitutionData(prevData => {
      if (!prevData) return prevData;
      return {
        ...prevData,
        lastSyncAt: currentTime,
      };
    });
    setLastSyncTime(currentTimeMs);

    const result = await syncData(data.itemId);

    if (result.success) {
      startPolling();
    } else {
      // Revert the optimistic update if sync failed
      setInstitutionData(prevData => {
        if (!prevData) return prevData;
        return {
          ...prevData,
          lastSyncAt: data?.lastSyncAt, // Revert to original
        };
      });
      setLastSyncTime(
        data?.lastSyncAt ? new Date(data.lastSyncAt).getTime() : null,
      );
      setTimeout(() => setShowSyncIndicator(false), 2000);
    }
  };

  // Calculate sync duration when completed
  const getSyncDuration = (): number | undefined => {
    if (
      syncStartTime &&
      importStatus?.status === 'completed' &&
      importStatus?.completedAt
    ) {
      const completedTime = new Date(importStatus.completedAt).getTime();
      return completedTime - syncStartTime;
    }
    return undefined;
  };

  // Determine sync status for indicator
  const getSyncStatus = ():
    | 'idle'
    | 'syncing'
    | 'success'
    | 'error'
    | 'pending' => {
    if (syncError) return 'error';
    if (isSyncLoading || importStatus?.status === 'in-progress' || isPolling) {
      return 'syncing';
    }
    if (importStatus?.status === 'completed') return 'success';
    if (importStatus?.status === 'failed') return 'error';

    // Check if we're within the 10-minute cooldown period
    if (lastSyncTime) {
      const now = Date.now();
      const tenMinutes = 10 * 60 * 1000;
      const timeSinceLastSync = now - lastSyncTime;

      if (timeSinceLastSync < tenMinutes) {
        return 'success'; // Still in cooldown, show "Synced" status
      }
    }

    return 'idle'; // Cooldown expired, show sync button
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
              data={institutionData}
              handleReconnect={handleReconnect}
              isReconnecting={isReconnecting}
              isReconnectionSuccess={isReconnectionSuccess}
              onSync={handleSync}
              showSyncIndicator={showSyncIndicator}
              syncStatus={getSyncStatus()}
              syncDuration={getSyncDuration()}
              isSyncLoading={isSyncLoading}
              isPolling={isPolling}
              importStatus={importStatus}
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
