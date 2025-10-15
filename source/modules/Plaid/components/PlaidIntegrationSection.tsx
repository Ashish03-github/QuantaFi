/**
 * PlaidIntegrationSection (Refactored)
 * Complete Plaid Integration Flow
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
import {View, StyleSheet} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {useTheme} from '../../../hooks';
import {DrawerNavigation} from '../../../navigation';
import {scale, verticalScale} from '../../../theme/scale';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../../theme/theme.type';
import usePlaidLinkController from '../controllers/usePlaidLinkController';
import {useGetBankAccounts} from '../hooks';
import BankAccountCard from './BankAccountCard';
import ConnectBank from './ConnectBank';
import {
  PlaidLoadingState,
  PlaidErrorState,
  PlaidSuccessMessage,
  PlaidAccountsHeader,
  PlaidCompactFooter,
} from './PlaidIntegrationComponents';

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
  const styles = React.useMemo(() => stylesFn(Colors), [Colors]);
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
  }, [accounts.length, previousAccountCount]);

  const hasAccounts = accounts && accounts.length > 0;
  const displayAccounts = compact
    ? accounts.slice(0, maxAccountsInCompact)
    : accounts;
  const hasMoreAccounts = compact && accounts.length > maxAccountsInCompact;

  const handleLinkAccount = async () => {
    try {
      await linkBankAccount();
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
    return <PlaidLoadingState />;
  }

  // Error state
  if (fetchError && !hasAccounts) {
    return (
      <PlaidErrorState
        errorMessage={fetchError.errorMessage}
        onRetry={handleRetry}
      />
    );
  }

  // Success message (after adding account)
  if (showSuccessMessage) {
    return (
      <PlaidSuccessMessage
        onViewAccounts={() => setShowSuccessMessage(false)}
      />
    );
  }

  // No accounts state - Show connect bank
  if (!hasAccounts) {
    return <ConnectBank />;
  }

  // Has accounts state - Show account list
  return (
    <View style={styles.accountsContainer}>
      <PlaidAccountsHeader
        headerText={headerText}
        accountCount={accounts.length}
        compact={compact}
        isLinking={isLinking}
        onAddBank={handleLinkAccount}
      />

      <View style={styles.accountListContainer}>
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
        <PlaidCompactFooter
          hasMoreAccounts={hasMoreAccounts}
          totalAccountCount={accounts.length}
          isLinking={isLinking}
          onViewAll={handleViewAllAccounts}
          onAddMore={handleLinkAccount}
        />
      )}
    </View>
  );
};

const stylesFn = (Colors: ThemeColors) =>
  StyleSheet.create({
    accountsContainer: {
      flex: 1,
    },
    accountListContainer: {
      // gap: scale(12),
    },
  });

export default PlaidIntegrationSection;
