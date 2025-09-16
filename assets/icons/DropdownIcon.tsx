import { View, Text } from 'react-native';
import React from 'react';
import { IconProps } from './Bills';
import Svg, { Path } from 'react-native-svg';

const DropdownIcon = ({width = 9,height = 9,color = '#D9D9D9'}:IconProps) => {
  return (
    <Svg width={width} height={height} viewBox="0 0 9 9" fill="none">
        <Path
            d="M6.75 3.5625L4.5 5.8125L2.25 3.5625H6.75Z"
            fill={color}
            stroke={color}
            strokeWidth="2"
            strokeLinejoin="round"
        />
    </Svg>

  );
};

export default DropdownIcon;
