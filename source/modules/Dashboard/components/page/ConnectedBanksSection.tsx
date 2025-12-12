import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {AccountsList} from '../../../Plaid/components/AccountDetailsComponents';
import AccountsSkeleton from '../../../Plaid/components/AccountDetails/AccountsSkeleton';
import {useGetPinnedAccounts} from '../../hooks';
import {useTheme} from '../../../../hooks';
import {scale, verticalScale} from '../../../../theme/scale';
import {
  ThemeColors,
  ThemeFonts,
  ThemeLayout,
} from '../../../../theme/theme.type';

interface ConnectedBanksSectionProps {
  loading?: boolean;
}

const ConnectedBanksSection: React.FC<ConnectedBanksSectionProps> = ({
  loading = false,
}) => {
  const {pinnedAccounts, isPinnedAccountsLoading, hasLoadedOnce} =
    useGetPinnedAccounts();
  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  const isLoading = loading || isPinnedAccountsLoading || !hasLoadedOnce;
  const hasAccounts = pinnedAccounts.length > 0;

  const shouldShowSkeleton = isLoading && (hasAccounts || !hasLoadedOnce);
  if (shouldShowSkeleton) {
    const skeletonCount = hasAccounts ? pinnedAccounts.length : 2;

    return (
      <View style={styles.accountsListSection}>
        <View style={styles.simpleHeader}>
          <Text style={styles.simpleHeaderTitle}>Connected Accounts</Text>
        </View>
        <AccountsSkeleton count={skeletonCount} />
      </View>
    );
  }

  if (hasLoadedOnce && !hasAccounts) {
    return null;
  }

  if (hasAccounts) {
    return (
      <AccountsList
        showPinIcon={false}
        balancesLoading={false}
        accounts={pinnedAccounts}
      />
    );
  }

  return null;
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
  });

export default ConnectedBanksSection;
