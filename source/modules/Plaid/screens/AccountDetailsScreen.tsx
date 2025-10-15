import {View, Text, TouchableOpacity, ScrollView, Animated} from 'react-native';
import React, {useState, useRef, useEffect} from 'react';
import {Content} from '../../../components/common';
import {InstitutionConnection, HistoricalImportRequest} from '../types';
import {RouteProp, useRoute} from '@react-navigation/native';
import useBankAccountsStyles from '../styles/useBankAccountsStyles';
import {
  InstitutionHeader,
  AccountsList,
  TransactionsList,
  ReconnectBanner,
  SyncStatusIndicator,
  ImportProgressBottomSheet,
  AllTransactionsContent,
} from '../components';
import {
  useManualSync,
  useReconnectBank,
  useHistoricalImport,
  useAccountBalances,
} from '../hooks';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import LinearGradient from 'react-native-linear-gradient';
import {useTheme} from '../../../hooks';
import {scale} from '../../../theme/scale';
import {SCREEN_HEIGHT} from '../../../theme/layout';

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
  const {
    syncAccount,
    isSyncing,
    syncStatus,
    error: syncError,
    lastSyncTime,
    syncDuration,
  } = useManualSync();

  const {
    initiateReconnection,
    isReconnecting,
    error: reconnectError,
  } = useReconnectBank();

  const {
    startImport,
    cancelImport,
    progress: importProgress,
    isImporting,
    error: importError,
  } = useHistoricalImport();

  const {
    balances,
    getBalanceForAccount,
    loading: balancesLoading,
  } = useAccountBalances();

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

  const handleAccountPress = (account: any) => {
    // Handle account press - navigate to account details or show more info
    console.log('Account pressed:', account);
  };

  const handleViewAllTransactions = () => {
    setShowAllTransactions(true);
  };

  const handleCloseAllTransactionsSheet = () => {
    setShowAllTransactions(false);
  };

  const handleManualSync = async () => {
    if (!data?.itemId) return;
    await syncAccount(data.itemId);
  };

  const handleReconnect = async () => {
    if (!data?.itemId || !data?.institutionId) return;
    await initiateReconnection(data.itemId, data.institutionId);
  };

  const handleDismissReconnect = () => {
    setReconnectDismissed(true);
  };

  const handleShowMonthSelection = () => {
    setShowMonthSelection(true);
  };

  const handleStartImport = async (months: number) => {
    if (!data?.itemId) return;

    // Calculate date range based on selected months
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
    // Refresh transactions after import
    console.log('Import completed, refresh transactions');
  };

  const handleCancelImport = () => {
    cancelImport();
  };

  const handleCloseImportSheet = () => {
    setShowImportSheet(false);
  };

  const handleImportFromTransactionSheet = async (months: number) => {
    // Close the all transactions sheet
    setShowAllTransactions(false);
    // Start the import process
    await handleStartImport(months);
  };

  return (
    <Content
      containerPadding={1}
      headerText="Account Details"
      // bottomSheetTitle={showAllTransactions ? 'All Transactions' : ''}
      bottomSheetTitle={' '}
      bottomSheetContent={
        showAllTransactions ? (
          <AllTransactionsContent
            itemId={data?.itemId}
            onImport={handleImportFromTransactionSheet}
            useMockData={true}
          />
        ) : (
          <></>
        )
      }
      bottomSheetHeight={scale(SCREEN_HEIGHT * 0.7)}
      showBottomSheet={showAllTransactions}
      onCloseBottomSheet={handleCloseAllTransactionsSheet}>
      <Animated.ScrollView
        style={[
          styles.accountDetailsContainer,
          {opacity: fadeAnim, transform: [{translateY: slideAnim}]},
        ]}
        showsVerticalScrollIndicator={false}>
        {/* Reconnection Banner - Compact Modern Design */}
        {requiresReconnection && !reconnectDismissed && (
          <View style={styles.compactReconnectBanner}>
            <View style={styles.reconnectBannerContent}>
              <View style={styles.reconnectIconContainer}>
                <Icon name="alert-circle" size={20} color={Colors.lightRed} />
              </View>
              <View style={styles.reconnectTextContent}>
                <Text style={styles.reconnectBannerTitle}>Connection Lost</Text>
                <Text style={styles.reconnectBannerMessage}>
                  Reconnect {data?.institutionName} to sync
                </Text>
              </View>
              <TouchableOpacity
                style={styles.reconnectBannerButton}
                onPress={handleReconnect}
                activeOpacity={0.7}>
                <Text style={styles.reconnectBannerButtonText}>Reconnect</Text>
              </TouchableOpacity>
            </View>
            <TouchableOpacity
              style={styles.reconnectDismissButton}
              onPress={handleDismissReconnect}>
              <Icon name="close" size={18} color={Colors.textGrey} />
            </TouchableOpacity>
          </View>
        )}

        {/* Institution Details Card with Gradient */}
        <View style={styles.modernCard}>
          <LinearGradient
            colors={[Colors.backgroundColor2, Colors.backgroundColor]}
            start={{x: 0, y: 0}}
            end={{x: 1, y: 1}}
            style={styles.gradientCard}>
            <InstitutionHeader data={data} />
          </LinearGradient>
        </View>

        {/* Accounts Section - Clean List Design */}
        <View style={styles.accountsListSection}>
          <View style={styles.simpleHeader}>
            <Text style={styles.simpleHeaderTitle}>Connected Accounts</Text>
            <View style={styles.simpleCountBadge}>
              <Text style={styles.simpleCountText}>
                {data?.accounts?.length || 0}
              </Text>
            </View>
          </View>

          {data?.accounts && data.accounts.length > 0 ? (
            data.accounts.map((account, index) => (
              <View
                key={account._id || index}
                style={styles.accountCardWrapper}>
                <View style={styles.accountCardMain}>
                  <View style={styles.accountCardTop}>
                    <View style={styles.accountCardLeft}>
                      <View style={styles.accountIconCircle}>
                        <Icon
                          name={
                            account.type === 'credit'
                              ? 'credit-card'
                              : account.type === 'depository' &&
                                account.subtype === 'checking'
                              ? 'checkbook'
                              : account.type === 'depository' &&
                                account.subtype === 'savings'
                              ? 'piggy-bank'
                              : 'bank'
                          }
                          size={24}
                          color={Colors.primaryColor}
                        />
                      </View>
                      <View style={styles.accountCardDetails}>
                        <Text style={styles.accountCardName}>
                          {account.name}
                        </Text>
                        <Text style={styles.accountCardType}>
                          {account.subtype} ••••{account.mask}
                        </Text>
                      </View>
                    </View>
                    {/* <Icon
                      name="chevron-right"
                      size={20}
                      color={Colors.textGrey}
                    /> */}
                  </View>

                  {/* Balance Row */}
                  <View style={styles.accountBalanceRow}>
                    <View style={styles.balanceItem}>
                      <Text style={styles.balanceItemLabel}>CURRENT</Text>
                      <Text style={styles.balanceItemValue}>
                        {balancesLoading
                          ? '---'
                          : `$${(
                              getBalanceForAccount(account.accountId)
                                ?.current || 0
                            ).toFixed(2)}`}
                      </Text>
                    </View>
                    <View style={styles.balanceDivider} />
                    <View style={styles.balanceItem}>
                      <Text style={styles.balanceItemLabel}>AVAILABLE</Text>
                      <Text
                        style={[
                          styles.balanceItemValue,
                          {color: Colors.green},
                        ]}>
                        {balancesLoading
                          ? '---'
                          : `$${(
                              getBalanceForAccount(account.accountId)
                                ?.available || 0
                            ).toFixed(2)}`}
                      </Text>
                    </View>
                  </View>
                </View>
              </View>
            ))
          ) : (
            <View style={styles.emptyAccountsState}>
              <Icon name="bank-off" size={48} color={Colors.textGrey} />
              <Text style={styles.emptyStateText}>No accounts connected</Text>
            </View>
          )}
        </View>

        {/* Recent Transactions Section - Modern Card */}
        <View style={[styles.modernCard, styles.lastCard]}>
          <TransactionsList
            itemId={data?.itemId}
            onViewAllPress={handleViewAllTransactions}
            maxTransactions={3}
            useMockData={true} // Set to true for testing, false for production
          />
        </View>
      </Animated.ScrollView>

      {/* Month Selection Bottom Sheet */}
      <View
        style={[
          styles.monthSelectionOverlay,
          {display: showMonthSelection ? 'flex' : 'none'},
        ]}
        pointerEvents={showMonthSelection ? 'auto' : 'none'}>
        <TouchableOpacity
          style={styles.monthSelectionBackdrop}
          activeOpacity={1}
          onPress={() => setShowMonthSelection(false)}
        />
        <Animated.View
          style={[
            styles.monthSelectionSheet,
            {
              transform: [
                {
                  translateY: showMonthSelection ? 0 : 500,
                },
              ],
            },
          ]}>
          <View style={styles.monthSheetHandle} />
          <Text style={styles.monthSheetTitle}>Select Import Duration</Text>
          <Text style={styles.monthSheetSubtitle}>
            Choose how many months of transaction history to import
          </Text>

          <TouchableOpacity
            style={styles.monthOptionCard}
            onPress={() => handleStartImport(3)}
            activeOpacity={0.7}>
            <LinearGradient
              colors={[
                'rgba(136, 225, 250, 0.15)',
                'rgba(136, 225, 250, 0.05)',
              ]}
              style={styles.monthOptionGradient}>
              <View style={styles.monthOptionContent}>
                <View style={styles.monthOptionLeft}>
                  <View style={styles.monthOptionIcon}>
                    <Icon
                      name="calendar-month"
                      size={24}
                      color={Colors.primaryColor}
                    />
                  </View>
                  <View>
                    <Text style={styles.monthOptionTitle}>3 Months</Text>
                    <Text style={styles.monthOptionSubtext}>
                      Recent transactions
                    </Text>
                  </View>
                </View>
                <Icon
                  name="chevron-right"
                  size={24}
                  color={Colors.primaryColor}
                />
              </View>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.monthOptionCard}
            onPress={() => handleStartImport(6)}
            activeOpacity={0.7}>
            <LinearGradient
              colors={['rgba(78, 210, 139, 0.15)', 'rgba(78, 210, 139, 0.05)']}
              style={styles.monthOptionGradient}>
              <View style={styles.monthOptionContent}>
                <View style={styles.monthOptionLeft}>
                  <View
                    style={[
                      styles.monthOptionIcon,
                      {backgroundColor: 'rgba(78, 210, 139, 0.2)'},
                    ]}>
                    <Icon
                      name="calendar-range"
                      size={24}
                      color={Colors.green}
                    />
                  </View>
                  <View>
                    <Text style={styles.monthOptionTitle}>6 Months</Text>
                    <Text style={styles.monthOptionSubtext}>
                      Extended history
                    </Text>
                  </View>
                </View>
                <Icon name="chevron-right" size={24} color={Colors.green} />
              </View>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.monthCancelButton}
            onPress={() => setShowMonthSelection(false)}
            activeOpacity={0.7}>
            <Text style={styles.monthCancelText}>Cancel</Text>
          </TouchableOpacity>
        </Animated.View>
      </View>

      {/* Import Progress Bottom Sheet */}
      <ImportProgressBottomSheet
        visible={showImportSheet}
        progress={importProgress}
        onCancel={handleCancelImport}
        onComplete={handleImportComplete}
        onClose={handleCloseImportSheet}
      />
    </Content>
  );
};

export default AccountDetailsScreen;
