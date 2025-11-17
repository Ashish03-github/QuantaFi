import {View, Text, StyleSheet} from 'react-native';
import React from 'react';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import {useTheme} from '../../../../hooks';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../../../theme/theme.type';
import {SCREEN_HEIGHT, SCREEN_WIDTH} from '../../../../theme/layout';

interface BudgetChartSkeletonProps {
  testID?:string
}

const BudgetChartSkeleton: React.FC<BudgetChartSkeletonProps> = props => {
  const {Colors} = useTheme();

  return (
    <View testID={props.testID} style={{marginTop: 20, borderRadius: 30, overflow: 'hidden'}}>
      <SkeletonPlaceholder
        borderRadius={4}
        backgroundColor={Colors.skeletonBackground}
        highlightColor={Colors.skeletonHighlight}>
        <View
          style={{
            height: SCREEN_HEIGHT / 4,
            width: SCREEN_WIDTH - 40,
          }} />
      </SkeletonPlaceholder>
    </View>
  );
};

export default BudgetChartSkeleton;
