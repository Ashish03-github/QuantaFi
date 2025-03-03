import {View, Text} from 'react-native';
import React from 'react';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import {useTheme} from '../../hooks';

const DropdownSkeleton = () => {
  const {Colors, Layout} = useTheme();

  return (
    <View style={{borderRadius: 100, overflow: 'hidden'}}>
      <SkeletonPlaceholder
        borderRadius={4}
        backgroundColor={Colors.skeletonBackground}
        highlightColor={Colors.skeletonHighlight}>
        <View
          style={{
            width: Layout.screenWidth.width / 2,
            height: 40,
          }}></View>
      </SkeletonPlaceholder>
    </View>
  );
};

export default DropdownSkeleton;
