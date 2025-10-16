import React from 'react';
import Feather from 'react-native-vector-icons/Feather';
import {IconProps} from '../types/commonTypes';
import {scale} from '../../../theme/scale';

const RefreshCw = ({
  testID,
  iconName = 'refresh-ccw',
  size = 24,
  color = '#88E1FA',
}: IconProps) => {
  return (
    <Feather testID={testID} name={iconName} size={scale(size)} color={color} />
  );
};

export default RefreshCw;
