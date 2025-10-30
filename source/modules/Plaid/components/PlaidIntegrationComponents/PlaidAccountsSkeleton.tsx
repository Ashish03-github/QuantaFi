import React from 'react';
import {View, StyleSheet} from 'react-native';
import {CustomizableSkeleton} from '../../../../components/common';
import {scale} from '../../../../theme/scale';
import {useBankAccountsStyles} from '../../styles';

type PlaidAccountsSkeletonProps = {
  count?: number;
};

const PlaidAccountsSkeleton: React.FC<PlaidAccountsSkeletonProps> = ({
  count = 5,
}) => {
  const {styles} = useBankAccountsStyles();
  return (
    <>
      {[...Array(count)].map((_, index) => (
        <View key={index} style={styles.bankContainer}>
          <View style={styles.bankIconContainer}>
            <CustomizableSkeleton
              card={1}
              cardWidth={50}
              cardHeight={50}
              borderRadius={50}
            />
          </View>

          {/* Bank Details */}
          <View style={styles.bankDetailsContainer}>
            <CustomizableSkeleton
              card={1}
              style={{width: scale(100), height: 12}}
            />
            <CustomizableSkeleton
              card={1}
              style={{width: scale(180), height: 12, marginTop: scale(14)}}
            />
          </View>
        </View>
      ))}
    </>
  );
};

const styles = StyleSheet.create({
  header: {
    marginBottom: scale(12),
  },
  list: {
    marginTop: scale(40),
    gap: scale(10),
  },
  item: {
    marginBottom: scale(10),
  },
});

export default PlaidAccountsSkeleton;
