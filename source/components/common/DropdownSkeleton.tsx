import {View, Text} from 'react-native';
import React from 'react';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import {useTheme} from '../../hooks';

interface DropdownSkeletonProps {
  testID?:string
}
const DropdownSkeleton:React.FC<DropdownSkeletonProps> = ({
  testID
}) => {
  const {Colors, Layout} = useTheme();

  return (
    <View testID={testID} style={{borderRadius: 100, overflow: 'hidden'}}>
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
