import React from 'react';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {IconProps} from '../types/commonTypes';
import {scale} from '../../../theme/scale';

const AlertCircleOutline = ({
  testID,
  iconName = 'alert-circle-outline',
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

export default AlertCircleOutline;

