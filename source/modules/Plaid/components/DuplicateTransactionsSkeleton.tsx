import React from 'react';
import {View, StyleSheet} from 'react-native';
import {CustomizableSkeleton} from '../../../components/common';
import {scale, verticalScale} from '../../../theme/scale';
import {useBankAccountsStyles} from '../styles';
import TransactionsSkeleton from './AccountDetails/TransactionsSkeleton';

type DuplicateTransactionsSkeletonProps = {
  groupCount?: number;
  pairsPerGroup?: number;
};

const DuplicateTransactionsSkeleton: React.FC<
  DuplicateTransactionsSkeletonProps
> = ({groupCount = 2}) => {
  return (
    <View style={localStyles.container}>
      {[...Array(groupCount)].map((_, index) => (
        <TransactionsSkeleton count={10} />
      ))}
    </View>
  );
};

const localStyles = StyleSheet.create({
  container: {
    paddingBottom: verticalScale(20),
  },
  duplicatePairContainer: {
    marginBottom: verticalScale(12),
    position: 'relative',
  },
  transactionWrapper: {
    marginBottom: verticalScale(8),
  },
  actionOptionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: verticalScale(10),
    gap: scale(8),
  },
});

export default DuplicateTransactionsSkeleton;
