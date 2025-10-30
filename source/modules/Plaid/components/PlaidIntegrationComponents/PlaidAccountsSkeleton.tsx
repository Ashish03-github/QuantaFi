import React from 'react';
import {View, StyleSheet} from 'react-native';
import {CustomizableSkeleton} from '../../../../components/common';
import {scale} from '../../../../theme/scale';
import {SCREEN_WIDTH} from '../../../../theme/layout';

const PlaidAccountsSkeleton: React.FC = () => {
  return (
    <View style={styles.list}>
      <CustomizableSkeleton
        card={7}
        cardHeight={scale(75)}
        borderRadius={scale(16)}
        cardWidth={SCREEN_WIDTH}
        style={styles.item}
      />
    </View>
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
