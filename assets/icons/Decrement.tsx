import { View, Text } from 'react-native';
import React from 'react';
import { IconProps } from './Bills';
import { scale } from '../../source/theme/scale';
import Svg, { Circle } from 'react-native-svg';

const Decrement:React.FC<IconProps> = ({
    color = '#88E1FA',
    width = scale(35),
    height = scale(35),
}) => {
  return (
    <Svg width={width} height={height} viewBox="0 0 35 35" fill="none">
        <Circle cx="17.5" cy="17.5" r="17.5" fill={color}/>
    </Svg>
  );
};

export default Decrement;
