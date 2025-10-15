/**
 * PlaidIntegrationSection - Complete Plaid Integration Flow
 *
 * Handles the complete flow:
 * 1. No accounts: Show connect button
 * 2. Linking in progress: Show loading state
 * 3. Has accounts: Show account list with quick view
 * 4. Error state: Show error message with retry
 * 5. Success state: Show success feedback
 *
 * Aligned with Plaid Requirements 1.1-1.6
 */

import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  FlatList,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {useTheme} from '../../../hooks';
import {DrawerNavigation} from '../../../navigation';
import {scale, verticalScale} from '../../../theme/scale';
import usePlaidLinkController from '../controllers/usePlaidLinkController';
import {useGetBankAccounts} from '../hooks';
import BankAccountCard from './BankAccountCard';
import Bank from '../assets/Bank';
import useBankAccountsStyles from '../styles/useBankAccountsStyles';
import ConnectBank from './ConnectBank';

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
  const {Colors} = useTheme();
  const {styles} = useBankAccountsStyles();
  const navigation = useNavigation<DrawerNavigation>();

  // Hooks
  const {
    linkBankAccount,
    isLoading: isLinking,
    error: linkError,
  } = usePlaidLinkController();
  const {
    accounts,
    isFetchingAccounts,
    error: fetchError,
    fetchAccounts,
  } = useGetBankAccounts();

  // Local state
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [previousAccountCount, setPreviousAccountCount] = useState(0);

  // Detect successful account addition
  useEffect(() => {
    if (accounts.length > previousAccountCount && previousAccountCount > 0) {
      setShowSuccessMessage(true);
      setTimeout(() => setShowSuccessMessage(false), 5000);
    }
    setPreviousAccountCount(accounts.length);
  }, [accounts.length]);

  const hasAccounts = accounts && accounts.length > 0;
  const displayAccounts = compact
    ? accounts.slice(0, maxAccountsInCompact)
    : accounts;
  const hasMoreAccounts = compact && accounts.length > maxAccountsInCompact;

  const handleLinkAccount = async () => {
    try {
      await linkBankAccount();
      // After successful linking, refresh accounts
      await fetchAccounts();
    } catch (error) {
      console.error('Error linking account:', error);
    }
  };

  const handleViewAllAccounts = () => {
    navigation.navigate('BankAccounts');
  };

  const handleRetry = async () => {
    await fetchAccounts();
  };

  // Loading state (initial fetch)
  if (isFetchingAccounts && !hasAccounts) {
    return (
      <View style={localStyles.loadingContainer}>
        <ActivityIndicator size="large" color={Colors.primaryColor} />
        <Text style={[styles.subTextStyles, {marginTop: verticalScale(10)}]}>
          Loading bank accounts...
        </Text>
      </View>
    );
  }

  // Error state
  if (fetchError && !hasAccounts) {
    return (
      <View style={localStyles.errorContainer}>
        <Icon name="alert-circle" size={48} color={Colors.lightRed} />
        <Text style={localStyles.errorTitle}>Unable to Load Accounts</Text>
        <Text style={localStyles.errorMessage}>
          {fetchError.errorMessage || 'Something went wrong'}
        </Text>
        <TouchableOpacity
          style={localStyles.retryButton}
          onPress={handleRetry}
          activeOpacity={0.7}>
          <Icon name="refresh" size={20} color={Colors.white} />
          <Text style={localStyles.retryButtonText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // Success message (after adding account)
  if (showSuccessMessage) {
    return (
      <View style={localStyles.successContainer}>
        <Icon name="check-circle" size={48} color={Colors.green} />
        <Text style={localStyles.successTitle}>Bank Account Connected!</Text>
        <Text style={localStyles.successMessage}>
          Your account has been securely linked and transactions are being
          imported.
        </Text>
        <TouchableOpacity
          style={localStyles.successButton}
          onPress={() => setShowSuccessMessage(false)}
          activeOpacity={0.7}>
          <Text style={localStyles.successButtonText}>View Accounts</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // No accounts state - Show connect bank
  if (!hasAccounts) {
    return (
      // <View style={localStyles.emptyStateContainer}>
      //   {showHeader && (
      //     <View style={localStyles.headerContainer}>
      //       <Text style={styles.headingText}>{headerText}</Text>
      //       <Text style={styles.subTextStyles}>
      //         Connect your bank securely via Plaid
      //       </Text>
      //     </View>
      //   )}

      //   <View style={localStyles.emptyIconContainer}>
      //     <View style={styles.backgroundBankAccount}>
      //       <Bank iconName="bank-plus" size={55} color={Colors.primaryColor} />
      //     </View>
      //     <Text style={styles.linkBankAccountText}>
      //       Link Your Bank {'\n'} Securely Via Plaid
      //     </Text>
      //     <Text
      //       style={[
      //         styles.subTextStyles,
      //         {textAlign: 'center', marginTop: verticalScale(10)},
      //       ]}>
      //       Connect to 10,000+ financial institutions{'\n'}
      //       Bank-grade security with AES-256 encryption
      //     </Text>
      //   </View>

      //   <View style={localStyles.buttonContainer}>
      //     <TouchableOpacity
      //       style={[
      //         localStyles.connectButton,
      //         {backgroundColor: isLinking ? Colors.grey : Colors.primaryColor},
      //       ]}
      //       onPress={handleLinkAccount}
      //       disabled={isLinking}
      //       activeOpacity={0.7}>
      //       {isLinking ? (
      //         <>
      //           <ActivityIndicator size="small" color={Colors.white} />
      //           <Text style={localStyles.connectButtonText}>Connecting...</Text>
      //         </>
      //       ) : (
      //         <>
      //           <Icon name="link-variant" size={20} color={Colors.white} />
      //           <Text style={localStyles.connectButtonText}>
      //             Connect Bank Account
      //           </Text>
      //         </>
      //       )}
      //     </TouchableOpacity>

      //     {linkError && (
      //       <View style={localStyles.linkErrorContainer}>
      //         <Icon name="alert" size={16} color={Colors.lightRed} />
      //         <Text style={localStyles.linkErrorText}>
      //           {linkError.errorMessage}
      //         </Text>
      //       </View>
      //     )}
      //   </View>
      // </View>
      <ConnectBank />
    );
  }

  // Has accounts state - Show account list
  return (
    <View style={localStyles.accountsContainer}>
      <BankHeadingSection />

      {showHeader && (
        <View style={localStyles.headerContainer}>
          <View style={{flex: 1}}>
            <Text style={styles.headingText}>{headerText}</Text>
            <Text style={styles.subTextStyles}>
              {accounts.length} {accounts.length === 1 ? 'bank' : 'banks'}{' '}
              connected
            </Text>
          </View>

          {!compact && (
            <TouchableOpacity
              style={localStyles.addBankButton}
              onPress={handleLinkAccount}
              disabled={isLinking}
              activeOpacity={0.7}>
              <Icon name="plus-circle" size={24} color={Colors.primaryColor} />
              <Text style={localStyles.addBankButtonText}>Add Bank</Text>
            </TouchableOpacity>
          )}
        </View>
      )}

      <View style={localStyles.accountListContainer}>
        {displayAccounts.map((account, index) => (
          <BankAccountCard
            key={account.itemId || index}
            itemId={account.itemId}
            institutionId={account.institutionId}
            institutionName={account.institutionName}
            accounts={account.accounts}
            status={account.status}
            lastSyncAt={account.lastSyncAt}
          />
        ))}
      </View>

      {compact && (
        <View style={localStyles.compactFooter}>
          {hasMoreAccounts && (
            <TouchableOpacity
              style={localStyles.viewAllButton}
              onPress={handleViewAllAccounts}
              activeOpacity={0.7}>
              <Text style={localStyles.viewAllButtonText}>
                View All Banks ({accounts.length})
              </Text>
              <Icon
                name="chevron-right"
                size={20}
                color={Colors.primaryColor}
              />
            </TouchableOpacity>
          )}

          <TouchableOpacity
            style={[
              localStyles.addMoreButton,
              {
                backgroundColor: isLinking
                  ? Colors.grey
                  : Colors.backgroundColor2,
              },
            ]}
            onPress={handleLinkAccount}
            disabled={isLinking}
            activeOpacity={0.7}>
            {isLinking ? (
              <ActivityIndicator size="small" color={Colors.white} />
            ) : (
              <Icon name="plus" size={20} color={Colors.primaryColor} />
            )}
            <Text style={localStyles.addMoreButtonText}>
              {isLinking ? 'Connecting...' : 'Add Another Bank'}
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {!compact && (
        <TouchableOpacity
          style={[
            localStyles.addBankButtonFull,
            {
              backgroundColor: isLinking
                ? Colors.grey
                : Colors.backgroundColor2,
            },
          ]}
          onPress={handleLinkAccount}
          disabled={isLinking}
          activeOpacity={0.7}>
          {isLinking ? (
            <>
              <ActivityIndicator size="small" color={Colors.white} />
              <Text style={localStyles.addBankButtonFullText}>
                Connecting...
              </Text>
            </>
          ) : (
            <>
              <Icon name="plus-circle" size={20} color={Colors.primaryColor} />
              <Text style={localStyles.addBankButtonFullText}>
                Add Another Bank
              </Text>
            </>
          )}
        </TouchableOpacity>
      )}
    </View>
  );
};

const BankHeadingSection = () => {
  const {styles} = useBankAccountsStyles();
  return (
    <View
      style={{
        flex: 0.05,
        marginTop: scale(10),
      }}>
      <Text style={styles.headingText}>My Banks</Text>
      <Text style={styles.subTextStyles}>
        Manage and sync your bank account securely.
      </Text>

      <Text style={styles.connectedAccountsText}>Connected Banks</Text>
    </View>
  );
};

const localStyles = {
  loadingContainer: {
    flex: 1,
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
    paddingVertical: verticalScale(40),
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
    paddingVertical: verticalScale(40),
    paddingHorizontal: scale(20),
  },
  errorTitle: {
    fontSize: 20,
    fontWeight: '600' as const,
    color: '#fff',
    marginTop: verticalScale(16),
    marginBottom: verticalScale(8),
  },
  errorMessage: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center' as const,
    marginBottom: verticalScale(20),
  },
  retryButton: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    backgroundColor: '#88E1FA',
    paddingVertical: verticalScale(12),
    paddingHorizontal: scale(24),
    borderRadius: scale(25),
  },
  retryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600' as const,
    marginLeft: scale(8),
  },
  successContainer: {
    flex: 1,
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
    paddingVertical: verticalScale(40),
    paddingHorizontal: scale(20),
  },
  successTitle: {
    fontSize: 22,
    fontWeight: '700' as const,
    color: '#4ED28B',
    marginTop: verticalScale(16),
    marginBottom: verticalScale(8),
  },
  successMessage: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center' as const,
    marginBottom: verticalScale(24),
    lineHeight: 20,
  },
  successButton: {
    backgroundColor: '#4ED28B',
    paddingVertical: verticalScale(12),
    paddingHorizontal: scale(32),
    borderRadius: scale(25),
  },
  successButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600' as const,
  },
  emptyStateContainer: {
    flex: 1,
    justifyContent: 'space-between' as const,
  },
  headerContainer: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    marginBottom: verticalScale(16),
  },
  emptyIconContainer: {
    flex: 1,
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
  },
  buttonContainer: {
    paddingBottom: verticalScale(20),
  },
  connectButton: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    paddingVertical: verticalScale(14),
    paddingHorizontal: scale(24),
    borderRadius: scale(100),
    gap: scale(10),
  },
  connectButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600' as const,
    marginLeft: scale(8),
  },
  linkErrorContainer: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    marginTop: verticalScale(12),
    paddingHorizontal: scale(16),
  },
  linkErrorText: {
    color: '#FFAA9B',
    fontSize: 13,
    marginLeft: scale(6),
    textAlign: 'center' as const,
  },
  accountsContainer: {
    flex: 1,
  },
  addBankButton: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    gap: scale(6),
  },
  addBankButtonText: {
    color: '#88E1FA',
    fontSize: 14,
    fontWeight: '600' as const,
  },
  accountListContainer: {
    marginBottom: verticalScale(16),
  },
  compactFooter: {
    gap: verticalScale(12),
    paddingBottom: verticalScale(16),
  },
  viewAllButton: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    paddingVertical: verticalScale(12),
    backgroundColor: '#1A1A1A',
    borderRadius: scale(12),
  },
  viewAllButtonText: {
    color: '#88E1FA',
    fontSize: 15,
    fontWeight: '600' as const,
    marginRight: scale(4),
  },
  addMoreButton: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    paddingVertical: verticalScale(14),
    borderRadius: scale(100),
    gap: scale(8),
  },
  addMoreButtonText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600' as const,
    marginLeft: scale(6),
  },
  addBankButtonFull: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    paddingVertical: verticalScale(14),
    paddingHorizontal: scale(24),
    borderRadius: scale(100),
    marginTop: verticalScale(10),
    gap: scale(8),
  },
  addBankButtonFullText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600' as const,
    marginLeft: scale(8),
  },
};

export default PlaidIntegrationSection;
