import React from 'react';
import {View, StyleSheet} from 'react-native';
import {CustomizableSkeleton} from '../../../../components/common';
import {scale, verticalScale} from '../../../../theme/scale';

const AccountsSectionSkeleton: React.FC = () => {
  return (
    <CustomizableSkeleton
      card={3}
      style={styles.item}
      cardHeight={scale(110)}
      borderRadius={scale(16)}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    // marginHorizontal: scale(16),
    marginTop: verticalScale(20),
  },
  header: {
    marginBottom: verticalScale(12),
  },
  item: {
    marginBottom: verticalScale(10),
  },
});

export default AccountsSectionSkeleton;
