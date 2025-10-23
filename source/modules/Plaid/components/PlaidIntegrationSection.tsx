import React, {useState, useEffect} from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Text,
  TouchableOpacity,
} from 'react-native';
import {useNavigation, useFocusEffect} from '@react-navigation/native';
import {useTheme} from '../../../hooks';
import {DrawerNavigation} from '../../../navigation';
import {scale, verticalScale} from '../../../theme/scale';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../../theme/theme.type';
import usePlaidLinkController from '../controllers/usePlaidLinkController';
import {useGetBankAccounts, useHistoricalImport} from '../hooks';
import BankAccountCard from './BankAccountCard';
import ConnectBank from './ConnectBank';
import {
  PlaidLoadingState,
  PlaidAccountsHeader,
} from './PlaidIntegrationComponents';
import {PlaidErrorScreen, PlaidSuccessScreen} from '../screens';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {usePlaidReconnectController} from '../controllers';

interface PlaidIntegrationSectionProps {
  /** Compact mode for dashboard/home screen */
  compact?: boolean;
  /** Maximum accounts to show in compact mode */
  maxAccountsInCompact?: number;
  /** Show header text */
  showHeader?: boolean;
  /** Custom header text */
  headerText?: string;
}

const PlaidIntegrationSection: React.FC<PlaidIntegrationSectionProps> = ({
  compact = false,
  maxAccountsInCompact = 2,
  showHeader = true,
  headerText = 'Bank Accounts',
}) => {
  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );
  const navigation = useNavigation<DrawerNavigation>();

  // Local state
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [previousAccountCount, setPreviousAccountCount] = useState(0);

  // Hooks
  const {
    plaidData,
    linkBankAccount,
    error: linkError,
    isPlaidConnected,
    isLoading: isLinking,
    isPlaidConnectionFailed,
    setIsplaidConnected,
    setIsPlaidConnectionFailed,
  } = usePlaidLinkController();

  // Reconnect - moved to parent level for proper list refresh
  const {
    initiateReconnection,
    isReconnecting,
    isReconnectionSuccess,
    resetReconnection,
  } = usePlaidReconnectController();

  const {
    accounts,
    isFetchingAccounts,
    error: fetchError,
    fetchAccounts,
  } = useGetBankAccounts();

  // Detect successful account addition
  useEffect(() => {
    if (accounts.length > previousAccountCount && previousAccountCount > 0) {
      setShowSuccessMessage(true);
      setTimeout(() => setShowSuccessMessage(false), 5000);
    }
    setPreviousAccountCount(accounts.length);
  }, [accounts.length, previousAccountCount]);

  // Reset reconnection state when accounts change (after successful reconnection)
  useEffect(() => {
    if (accounts.length > 0 && isReconnectionSuccess) {
      // Reset reconnection success state after a brief delay to allow UI feedback
      setTimeout(() => {
        resetReconnection();
      }, 3000);
    }
  }, [accounts.length, isReconnectionSuccess, resetReconnection]);

  const hasAccounts = accounts && accounts.length > 0;
  const displayAccounts = compact
    ? accounts.slice(0, maxAccountsInCompact)
    : accounts;

  const handleLinkAccount = async () => {
    try {
      await linkBankAccount();
      await fetchAccounts();
    } catch (error) {
      console.error('Error linking account:', error);
    }
  };

  const handleReconnect = async (
    itemId: string,
    institutionId: string,
    institutionName: string,
  ) => {
    try {
      const result = await initiateReconnection(
        itemId,
        institutionId,
        institutionName,
      );
      if (result) {
        // The usePlaidReconnectController will automatically:
        // 1. Mark reconnection as complete
        // 2. Sync data for the reconnected institution
        // 3. Refresh accounts list via fetchAccounts()
        await fetchAccounts();
      } else {
        console.log(`❌ [${institutionName}] Reconnection failed to initiate`);
      }
    } catch (error: any) {
      console.error(`❌ [${institutionName}] Reconnection error:`, error);
    }
  };

  // Handle go back from success screen
  const handleSuccessGoBack = async () => {
    setIsplaidConnected(false);
    await fetchAccounts();
  };

  // Handle go back from error screen
  const handleErrorGoBack = async () => {
    setIsPlaidConnectionFailed(false);
    await fetchAccounts();
  };

  // Connection Success - Check this FIRST before checking hasAccounts
  if (isPlaidConnected && plaidData) {
    return (
      <PlaidSuccessScreen data={plaidData} onGoBack={handleSuccessGoBack} />
    );
  }

  if (isPlaidConnectionFailed) {
    return <PlaidErrorScreen onGoBack={handleErrorGoBack} />;
  }

  if (isFetchingAccounts && !hasAccounts) {
    return <PlaidLoadingState />;
  }

  if (!hasAccounts) {
    return <ConnectBank />;
  }

  return (
    <View style={styles.accountsContainer}>
      <PlaidAccountsHeader
        compact={compact}
        isLinking={isLinking}
        headerText={headerText}
        onAddBank={handleLinkAccount}
        accountCount={accounts.length}
      />

      <View style={styles.simpleHeader}>
        <Text style={styles.simpleHeaderTitle}>Connected Banks</Text>
        <View style={styles.simpleCountBadge}>
          <Text style={styles.simpleCountText}>{accounts.length}</Text>
        </View>
      </View>

      <View style={styles.accountListContainer}>
        {displayAccounts.map((account, index) => {
          if (account.status !== 'disconnected') {
            return (
              <BankAccountCard
                itemId={account.itemId}
                status={account.status}
                accounts={account.accounts}
                key={account.itemId || index}
                lastSyncAt={account.lastSyncAt}
                handleReconnect={handleReconnect}
                institutionId={account.institutionId}
                institutionName={account.institutionName}
                isReconnecting={isReconnecting}
                isReconnectionSuccess={isReconnectionSuccess}
              />
            );
          }
        })}
      </View>
    </View>
  );
};

const stylesFn = (
  Colors: ThemeColors,
  Fonts: ThemeFonts,
  Layout: ThemeLayout,
) =>
  StyleSheet.create({
    accountsContainer: {
      flex: 1,
      paddingBottom: scale(20),
    },
    accountListContainer: {
      // gap: scale(12),
    },

    simpleHeader: {
      ...Layout.row,
      ...Layout.alignItemsCenter,
      ...Layout.justifyContentBetween,
      // marginBottom: verticalScale(12),
    },
    simpleHeaderTitle: {
      ...Fonts.sz12,
      ...Fonts.font600,
      color: Colors.white,
    },
    simpleCountBadge: {
      width: scale(24),
      height: scale(24),
      marginLeft: scale(10),
      borderRadius: scale(12),
      ...Layout.alignItemsCenter,
      ...Layout.justifyContentCenter,
      backgroundColor: 'rgba(136, 225, 250, 0.2)',
    },
    simpleCountText: {
      ...Fonts.sz12,
      ...Fonts.font600,
      color: Colors.primaryColor,
    },
    viewAllTransactionsButton: {
      ...Layout.row,
      ...Layout.alignItemsCenter,
      ...Layout.justifyContentCenter,
      backgroundColor: 'transparent',
      borderRadius: 0,
      // paddingVertical: verticalScale(14),
      // marginTop: verticalScale(12),
      // gap: scale(6),
      elevation: 0,
      borderWidth: 0,
      marginBottom: 0,
      shadowOpacity: 0,
      borderTopWidth: 1,
      shadowColor: 'transparent',
      borderTopColor: 'rgba(136, 225, 250, 0.08)',
    },
    viewAllTransactionsText: {
      ...Fonts.sz12,
      letterSpacing: 0,
      ...Fonts.font500,
      textTransform: 'none',
      color: Colors.primaryColor,
    },

    // Success
    statusScreenContainer: {
      flex: 1,
      paddingVertical: scale(20),
    },
    statusIconContainer: {
      ...Layout.alignItemsCenter,
      ...Layout.justifyContentCenter,
      marginTop: verticalScale(30),
      marginBottom: verticalScale(20),
    },
    statusIconBackground: {
      width: scale(150),
      height: scale(150),
      borderRadius: scale(100),
      ...Layout.alignItemsCenter,
      ...Layout.justifyContentCenter,
    },
    statusContentContainer: {
      paddingHorizontal: scale(10),
      marginTop: verticalScale(20),
    },
    statusTitleText: {
      ...Fonts.sz28,
      ...Fonts.font600,
      color: Colors.white,
      textAlign: 'center',
      marginBottom: verticalScale(16),
    },
    statusMessageText: {
      ...Fonts.sz16,
      ...Fonts.font400,
      color: Colors.textGrey,
      textAlign: 'center',
      lineHeight: scale(24),
      marginBottom: verticalScale(24),
    },
    statusDetailsBox: {
      backgroundColor: Colors.backgroundColor2,
      borderRadius: scale(16),
      padding: scale(16),
      marginBottom: verticalScale(20),
    },
    statusDetailRow: {
      ...Layout.row,
      ...Layout.alignItemsCenter,
      marginBottom: scale(12),
    },
    statusDetailLabel: {
      ...Fonts.sz14,
      ...Fonts.font500,
      color: Colors.lightGrey,
      marginLeft: scale(10),
      flex: 0.4,
    },
    statusDetailValue: {
      ...Fonts.sz14,
      ...Fonts.font600,
      color: Colors.white,
      flex: 0.6,
    },
    statusInfoText: {
      ...Fonts.sz14,
      ...Fonts.font400,
      ...Fonts.textCenter,
      lineHeight: scale(20),
      color: Colors.lighterGrey,
      marginTop: verticalScale(10),
    },
    statusButtonsContainer: {
      marginTop: verticalScale(30),
      paddingBottom: verticalScale(20),
    },
    statusPrimaryButton: {
      borderRadius: scale(100),
      marginBottom: verticalScale(12),
    },
    statusSecondaryButton: {
      backgroundColor: Colors.backgroundColor2,
      borderRadius: scale(100),
      marginBottom: verticalScale(12),
    },
    statusButtonTextStyle: {
      ...Fonts.sz18,
      ...Fonts.font600,
    },
    statusSecondaryButtonTextStyle: {
      ...Fonts.sz16,
      ...Fonts.font500,
      color: Colors.white,
    },
    // Error Screen Specific Styles
    errorSuggestionsContainer: {
      backgroundColor: Colors.backgroundColor2,
      borderRadius: scale(16),
      padding: scale(16),
      marginTop: verticalScale(16),
    },
    errorSuggestionsTitle: {
      ...Fonts.sz16,
      ...Fonts.font600,
      color: Colors.white,
      marginBottom: verticalScale(12),
    },
    errorSuggestionItem: {
      ...Layout.row,
      ...Layout.alignItemsCenter,
      marginBottom: scale(8),
    },
    errorSuggestionText: {
      ...Fonts.sz14,
      ...Fonts.font400,
      color: Colors.textGrey,
      marginLeft: scale(8),
      flex: 1,
      lineHeight: scale(20),
    },
    errorHelpContainer: {
      ...Layout.row,
      ...Layout.alignItemsCenter,
      ...Layout.justifyContentCenter,
      marginTop: verticalScale(20),
      paddingHorizontal: scale(20),
    },
    errorHelpText: {
      ...Fonts.sz12,
      ...Fonts.font400,
      color: Colors.textGrey,
      marginLeft: scale(8),
      textAlign: 'center',
      flex: 1,
    },
    errorSecondaryButtonsRow: {
      ...Layout.row,
      ...Layout.justifyContentBetween,
      gap: scale(10),
    },
    errorHalfButton: {
      flex: 1,
    },
    errorDetailsBox: {
      backgroundColor: Colors.backgroundColor2,
      borderRadius: scale(16),
      padding: scale(16),
      marginTop: verticalScale(16),
    },
    errorDetailItem: {
      ...Layout.row,
      ...Layout.alignItemsCenter,
      marginBottom: scale(14),
      paddingBottom: scale(14),
      borderBottomWidth: 1,
      borderBottomColor: Colors.backgroundColor,
    },
    errorDetailTextContainer: {
      flex: 1,
      marginLeft: scale(12),
    },
    errorDetailLabel: {
      ...Fonts.sz12,
      ...Fonts.font400,
      color: Colors.textGrey,
      marginBottom: scale(4),
    },
    errorDetailValue: {
      ...Fonts.sz14,
      ...Fonts.font600,
      color: Colors.white,
    },
    technicalDetailsContainer: {
      backgroundColor: Colors.backgroundColor2,
      borderRadius: scale(16),
      marginTop: verticalScale(16),
      overflow: 'hidden',
    },
    technicalDetailsHeader: {
      ...Layout.row,
      ...Layout.alignItemsCenter,
      padding: scale(16),
    },
    technicalDetailsHeaderText: {
      ...Fonts.sz14,
      ...Fonts.font500,
      color: Colors.textGrey,
      marginLeft: scale(8),
      flex: 1,
    },
    technicalDetailsContent: {
      padding: scale(16),
      paddingTop: 0,
      backgroundColor: Colors.backgroundColor,
    },
    technicalDetailsText: {
      ...Fonts.sz12,
      ...Fonts.font400,
      color: Colors.lightGrey,
      lineHeight: scale(18),
      fontFamily: 'monospace',
    },
    suggestionsTitleContainer: {
      ...Layout.row,
      ...Layout.alignItemsCenter,
      marginBottom: verticalScale(12),
    },
    suggestionNumber: {
      width: scale(24),
      height: scale(24),
      borderRadius: scale(12),
      backgroundColor: Colors.primaryColor,
      ...Layout.justifyContentCenter,
      ...Layout.alignItemsCenter,
      marginRight: scale(10),
    },
    suggestionNumberText: {
      ...Fonts.sz12,
      ...Fonts.font600,
      color: Colors.backgroundColor,
    },
    // Imported Data Display Styles (Success Screen)
    importedDataContainer: {
      backgroundColor: Colors.backgroundColor2,
      borderRadius: scale(16),
      padding: scale(16),
      marginTop: verticalScale(16),
    },
    importedDataTitle: {
      ...Fonts.sz18,
      ...Fonts.font600,
      color: Colors.white,
      marginBottom: verticalScale(12),
    },
    importedAccountItem: {
      ...Layout.row,
      ...Layout.alignItemsCenter,
      backgroundColor: Colors.backgroundColor,
      borderRadius: scale(12),
      padding: scale(12),
      marginBottom: scale(10),
    },
    importedAccountIcon: {
      width: scale(40),
      height: scale(40),
      borderRadius: scale(20),
      backgroundColor: Colors.backgroundColor2,
      ...Layout.justifyContentCenter,
      ...Layout.alignItemsCenter,
      marginRight: scale(12),
    },
    importedAccountDetails: {
      flex: 1,
    },
    importedAccountName: {
      ...Fonts.sz15,
      ...Fonts.font600,
      color: Colors.white,
      marginBottom: scale(2),
    },
    importedAccountType: {
      ...Fonts.sz12,
      ...Fonts.font400,
      color: Colors.lightGrey,
    },
    importedAccountBalance: {
      ...Fonts.sz16,
      ...Fonts.font600,
      color: Colors.green,
    },
    importedTransactionItem: {
      ...Layout.row,
      ...Layout.alignItemsCenter,
      ...Layout.justifyContentBetween,
      borderBottomWidth: 1,
      borderBottomColor: Colors.backgroundColor,
      paddingVertical: scale(12),
    },
    importedTransactionLeft: {
      flex: 1,
      marginRight: scale(12),
    },
    importedTransactionName: {
      ...Fonts.sz14,
      ...Fonts.font500,
      color: Colors.white,
      marginBottom: scale(2),
    },
    importedTransactionDate: {
      ...Fonts.sz12,
      ...Fonts.font400,
      color: Colors.textGrey,
    },
    importedTransactionAmount: {
      ...Fonts.sz15,
      ...Fonts.font600,
    },
    moreItemsText: {
      ...Fonts.sz13,
      ...Fonts.font500,
      ...Fonts.textCenter,
      color: Colors.primaryColor,
      marginTop: scale(8),
    },
    securityBadgeContainer: {
      ...Layout.row,
      ...Layout.alignItemsCenter,
      ...Layout.justifyContentCenter,
      backgroundColor: 'rgba(78, 210, 139, 0.1)',
      borderRadius: scale(20),
      padding: scale(12),
      marginTop: verticalScale(20),
    },
    securityBadgeText: {
      ...Fonts.sz11,
      ...Fonts.font400,
      color: Colors.green,
      marginLeft: scale(8),
      textAlign: 'center',
    },
  });

export default PlaidIntegrationSection;
