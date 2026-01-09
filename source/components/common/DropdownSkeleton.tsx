import {View, Text} from 'react-native';
import React from 'react';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import {useTheme} from '../../hooks';
import {scale, verticalScale} from '../../theme/scale';

interface DropdownSkeletonProps {
  testID?: string;
}
const DropdownSkeleton: React.FC<DropdownSkeletonProps> = ({testID}) => {
  const {Colors, Layout} = useTheme();

  return (
    <View
      testID={testID}
      style={{borderRadius: 100, overflow: 'hidden', marginLeft: scale(10)}}>
      <SkeletonPlaceholder
        borderRadius={4}
        backgroundColor={Colors.skeletonBackground}
        highlightColor={Colors.skeletonHighlight}>
        <View
          style={{
            width: Layout.screenWidth.width / 3,
            height: verticalScale(26),
          }}
        />
      </SkeletonPlaceholder>
    </View>
  );
};

export default DropdownSkeleton;
