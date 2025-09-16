import {View, Text} from 'react-native';
import React from 'react';
import {CustomizableSkeleton} from '../../../components/common';

const SummaryReportSkeleton = () => {
  return (
    <View testID="summary-skeleton">
      <CustomizableSkeleton
        card={1}
        cardWidth={130}
        cardHeight={33}
        style={{alignSelf: 'flex-end'}}
      />
      <CustomizableSkeleton card={1} cardHeight={100} style={{marginTop: 10}} />
    </View>
  );
};

export default SummaryReportSkeleton;
