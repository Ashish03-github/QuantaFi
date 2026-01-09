import React from 'react';
import {View, StyleSheet} from 'react-native';
import {CustomizableSkeleton} from '../../../../components/common';
import {scale, verticalScale} from '../../../../theme/scale';
import {useBankAccountsStyles} from '../../styles';

type TransactionsSkeletonProps = {
  count?: number;
};
const TransactionsSkeleton: React.FC<TransactionsSkeletonProps> = ({
  count = 5,
}) => {
  const {styles: bankAccountStyles} = useBankAccountsStyles();

  return (
    <>
      {[...Array(count)].map((_, index) => (
        <View
          key={index}
          style={[
            bankAccountStyles.enhancedTransactionItem,
            localStyles.wrapper,
          ]}>
          <View style={bankAccountStyles.transactionIconContainer}>
            <CustomizableSkeleton
              card={1}
              cardWidth={38}
              cardHeight={38}
              borderRadius={38}
            />
          </View>

          <View style={bankAccountStyles.enhancedTransactionDetails}>
            {/* Top Row */}
            <View style={bankAccountStyles.transactionTopRow}>
              <View style={bankAccountStyles.transactionNameContainer}>
                <CustomizableSkeleton
                  card={1}
                  cardHeight={10}
                  style={{width: scale(200)}}
                />
              </View>

              <CustomizableSkeleton
                card={1}
                cardHeight={20}
                style={{width: scale(50)}}
              />
            </View>

            {/* Bottom Row */}
            <View style={bankAccountStyles.transactionBottomRow}>
              <CustomizableSkeleton card={1} cardWidth={100} cardHeight={10} />
            </View>
          </View>
        </View>
      ))}
    </>
  );
};

const localStyles = StyleSheet.create({
  wrapper: {
    marginBottom: verticalScale(8),
  },
});

export default TransactionsSkeleton;
