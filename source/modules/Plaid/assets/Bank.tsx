import React from 'react';
import Svg, {G, Path, Polygon} from 'react-native-svg';
import {IconProps} from '../types';
import MaterialDesignIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {scale} from '../../../theme/scale';

const Bank = ({
  testID,
  iconName = 'bank',
  size = 24,
  color = '#88E1FA',
}: IconProps) => {
  return (
    <MaterialDesignIcons name={iconName} size={scale(size)} color={color} />
  );
};

export default Bank;
