import React from 'react';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {IconProps} from '../types/commonTypes';
import {scale} from '../../../theme/scale';

const PackageVariant = ({
  testID,
  iconName = 'package-variant',
  size = 24,
  color = '#88E1FA',
}: IconProps) => {
  return (
    <MaterialCommunityIcons
      testID={testID}
      name={iconName}
      size={scale(size)}
      color={color}
    />
  );
};

export default PackageVariant;

