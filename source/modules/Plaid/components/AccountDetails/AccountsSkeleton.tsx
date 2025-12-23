import React from 'react';
import {View, StyleSheet, Text} from 'react-native';
import {CustomizableSkeleton} from '../../../../components/common';
import {scale, verticalScale} from '../../../../theme/scale';
import useBankAccountsStyles from '../../styles/useBankAccountsStyles';

interface AccountsSkeletonProps {
  count?: number;
}

const AccountsSkeleton: React.FC<AccountsSkeletonProps> = ({ count = 3 }) => {
  const {styles: bankAccountStyles} = useBankAccountsStyles();

  return (
    <>
      {[...Array(count)].map((_, index) => (
        <View key={index} style={bankAccountStyles.accountCardWrapper}>
          <View style={bankAccountStyles.accountCardMain}>
            <View style={bankAccountStyles.accountCardTop}>
              <View style={bankAccountStyles.accountCardLeft}>
                <CustomizableSkeleton
                  card={1}
                  style={bankAccountStyles.accountIconCircle}
                />

                <View style={bankAccountStyles.accountCardDetails}>
                  <CustomizableSkeleton
                    card={1}
                    style={{width: scale(200)}}
                    cardHeight={12}
                  />
                  <CustomizableSkeleton
                    card={1}
                    cardHeight={10}
                    style={{width: scale(140), marginTop: scale(10)}}
                  />
                </View>
              </View>
            </View>

            {/* Balance Row */}
            <View
              style={[
                bankAccountStyles.accountBalanceRow,
                // {paddingVertical: scale(20)},
              ]}>
              <View style={bankAccountStyles.balanceItem}>
                <CustomizableSkeleton
                  card={1}
                  cardHeight={12}
                  style={{width: scale(100), marginVertical: scale(8)}}
                />
              </View>

              <View style={[bankAccountStyles.balanceDivider]} />

              <View style={bankAccountStyles.balanceItem}>
                <CustomizableSkeleton
                  card={1}
                  cardHeight={12}
                  style={{width: scale(100), marginVertical: scale(8)}}
                />
              </View>
            </View>
          </View>
        </View>
      ))}
    </>
  );
};

const localStyles = StyleSheet.create({
  headerWrapper: {
    marginBottom: verticalScale(12),
  },
  sectionTitle: {
    marginBottom: verticalScale(10),
    paddingHorizontal: scale(4),
  },
  itemWrapper: {
    marginBottom: verticalScale(8),
  },
  inlineSpacing: {
    marginBottom: verticalScale(6),
  },
});

export default AccountsSkeleton;
