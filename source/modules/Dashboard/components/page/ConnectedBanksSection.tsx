import React from 'react';
import {AccountsList} from '../../../Plaid/components/AccountDetailsComponents';
import {useGetPinnedAccounts} from '../../hooks';

const ConnectedBanksSection: React.FC = () => {
  const {pinnedAccounts, isPinnedAccountsLoading, hasLoadedOnce} =
    useGetPinnedAccounts();

  if (!hasLoadedOnce || isPinnedAccountsLoading) {
    return null;
  }

  if (pinnedAccounts.length === 0) {
    return null;
  }

  return (
    <AccountsList
      showPinIcon={false}
      balancesLoading={false}
      accounts={pinnedAccounts}
    />
  );
};

export default ConnectedBanksSection;
