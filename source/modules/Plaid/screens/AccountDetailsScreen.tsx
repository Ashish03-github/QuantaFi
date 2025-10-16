/**
 * AccountDetailsScreen (Refactored)
 * Displays detailed information about a connected bank institution
 * Includes accounts list, transactions, sync status, and import functionality
 */

import {View, ScrollView, Animated} from 'react-native';
import React, {useState, useRef, useEffect} from 'react';
import {Content} from '../../../components/common';
import {InstitutionConnection, HistoricalImportRequest} from '../types';
import {RouteProp, useRoute} from '@react-navigation/native';
import useBankAccountsStyles from '../styles/useBankAccountsStyles';
import {
  InstitutionHeader,
  TransactionsList,
  ImportProgressBottomSheet,
  AllTransactionsContent,
} from '../components';
import {
  useManualSync,
  useReconnectBank,
  useHistoricalImport,
  useAccountBalances,
} from '../hooks';
import LinearGradient from 'react-native-linear-gradient';
import {useTheme} from '../../../hooks';
import {scale} from '../../../theme/scale';
import {SCREEN_HEIGHT} from '../../../theme/layout';
import {
  ReconnectionBanner,
  AccountsList,
  MonthSelectionSheet,
} from './AccountDetailsComponents';

const AccountDetailsScreen: React.FC = () => {
  const route: RouteProp<{params: {data?: InstitutionConnection}}, 'params'> =
    useRoute();
  const {data} = route.params;
  const {styles} = useBankAccountsStyles();
  const {Colors} = useTheme();

  // State management
  const [showImportSheet, setShowImportSheet] = useState(false);
  const [showMonthSelection, setShowMonthSelection] = useState(false);
  const [reconnectDismissed, setReconnectDismissed] = useState(false);
  const [showAllTransactions, setShowAllTransactions] = useState(false);

  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  // Hooks
  const {syncAccount, isSyncing} = useManualSync();
  const {initiateReconnection} = useReconnectBank();
  const {startImport, cancelImport, progress: importProgress} = useHistoricalImport();
  const {getBalanceForAccount, loading: balancesLoading} = useAccountBalances();

  // Determine if reconnection is needed
  const requiresReconnection =
    data?.status === 'disconnected' ||
    data?.status === 'error' ||
    data?.status === 'expired';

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
  const handleReconnect = async () => {
    if (!data?.itemId || !data?.institutionId) return;
    await initiateReconnection(data.itemId, data.institutionId);
  };

  const handleDismissReconnect = () => {
    setReconnectDismissed(true);
  };

  const handleStartImport = async (months: number) => {
    if (!data?.itemId) return;

    const endDate = new Date();
    const startDate = new Date();
    startDate.setMonth(startDate.getMonth() - months);

    const importRequest: HistoricalImportRequest = {
      itemId: data.itemId,
      startDate: startDate.toISOString(),
      endDate: endDate.toISOString(),
      accountIds: data.accounts?.map(acc => acc.accountId),
    };

    setShowMonthSelection(false);
    setShowImportSheet(true);
    await startImport(importRequest);
  };

  const handleImportComplete = () => {
    setShowImportSheet(false);
    console.log('Import completed, refresh transactions');
  };

  const handleImportFromTransactionSheet = async (months: number) => {
    setShowAllTransactions(false);
    await handleStartImport(months);
  };

  return (
    <Content
      containerPadding={1}
      headerText="Account Details"
      bottomSheetTitle={' '}
      bottomSheetContent={
        showAllTransactions ? (
          <AllTransactionsContent
            itemId={data?.itemId}
            onImport={handleImportFromTransactionSheet}
            useMockData={false} // Using real API data with automatic fallbacks
          />
        ) : (
          <></>
        )
      }
      bottomSheetHeight={scale(SCREEN_HEIGHT * 0.7)}
      showBottomSheet={showAllTransactions}
      onCloseBottomSheet={() => setShowAllTransactions(false)}>
      <Animated.ScrollView
        style={[
          styles.accountDetailsContainer,
          {opacity: fadeAnim, transform: [{translateY: slideAnim}]},
        ]}
        showsVerticalScrollIndicator={false}>
        {/* Reconnection Banner */}
        {requiresReconnection && !reconnectDismissed && (
          <ReconnectionBanner
            institutionName={data?.institutionName || ''}
            onReconnect={handleReconnect}
            onDismiss={handleDismissReconnect}
          />
        )}

        {/* Institution Details Card */}
        <View style={styles.modernCard}>
          <LinearGradient
            colors={[Colors.backgroundColor2, Colors.backgroundColor]}
            start={{x: 0, y: 0}}
            end={{x: 1, y: 1}}
            style={styles.gradientCard}>
            <InstitutionHeader data={data} />
          </LinearGradient>
        </View>

        {/* Accounts List */}
        <AccountsList
          accounts={data?.accounts}
          getBalanceForAccount={getBalanceForAccount}
          balancesLoading={balancesLoading}
        />

        {/* Recent Transactions */}
        <View style={[styles.modernCard, styles.lastCard]}>
          <TransactionsList
            itemId={data?.itemId}
            onViewAllPress={() => setShowAllTransactions(true)}
            maxTransactions={3}
            useMockData={false} // Using real API data with automatic fallbacks
          />
        </View>
      </Animated.ScrollView>

      {/* Month Selection Bottom Sheet */}
      <MonthSelectionSheet
        visible={showMonthSelection}
        onSelectMonths={handleStartImport}
        onClose={() => setShowMonthSelection(false)}
      />

      {/* Import Progress Bottom Sheet */}
      <ImportProgressBottomSheet
        visible={showImportSheet}
        progress={importProgress}
        onCancel={() => cancelImport()}
        onComplete={handleImportComplete}
        onClose={() => setShowImportSheet(false)}
      />
    </Content>
  );
};

export default AccountDetailsScreen;
