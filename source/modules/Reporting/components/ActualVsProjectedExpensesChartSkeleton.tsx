import {View, Text} from 'react-native';
import React from 'react';
import {CustomizableSkeleton} from '../../../components/common';
import useReportingStyle from '../styles/useReportingStyle';

interface ActualVsProjectedExpensesChartSkeletonProps {
  testID?: string;
}

const ActualVsProjectedExpensesChartSkeleton: React.FC<
  ActualVsProjectedExpensesChartSkeletonProps
> = ({testID}) => {
  const {styles} = useReportingStyle();
  return (
    <View testID={testID}>
      <View style={styles.dropdownAndIndicatorContainer}>
        <CustomizableSkeleton card={1} cardWidth={120} cardHeight={33} />
      </View>

      <CustomizableSkeleton card={1} cardHeight={200} style={{marginTop: 10}} />
    </View>
  );
};

export default ActualVsProjectedExpensesChartSkeleton;
