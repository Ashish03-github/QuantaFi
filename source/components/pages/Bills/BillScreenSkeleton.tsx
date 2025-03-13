import { ScrollView, StyleSheet, View } from 'react-native';
import React from 'react';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import { useTheme } from '../../../hooks';
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../../theme/layout';
import { scale } from '../../../theme/scale';

const BillScreenSkeleton = () => {
  const { Colors } = useTheme();
  return (
      <View style={{marginTop: scale(14), borderRadius: 30, overflow: 'hidden'}}>
        <SkeletonPlaceholder
          borderRadius={4}
          backgroundColor={Colors.skeletonBackground}
          highlightColor={Colors.skeletonHighlight}>
          <View
            style={{
              height: SCREEN_HEIGHT / 6.5,
              width: SCREEN_WIDTH - 40,
            }}></View>
        </SkeletonPlaceholder>
      </View>
  );
};

const styles = StyleSheet.create({
  skeletonItemStyle:{ 
    width: "100%",
    height: scale(130),
    paddingHorizontal: scale(16),
  }
})
export default BillScreenSkeleton;
