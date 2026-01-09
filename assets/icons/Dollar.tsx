import { View, Text } from 'react-native';
import React from 'react';
import Svg, { Path } from 'react-native-svg';
import { IconProps } from './Bills';

const Dollar = ({width = 30,height = 30,color = '#88E1FA'}:IconProps) => {
  return (
    <Svg width={width} height={height} viewBox="0 0 30 30" fill="none">
        <Path
            d="M23.0212 10.185C23.0212 7.3225 19.43 5 15 5C10.57 5 6.97875 7.32125 6.97875 10.185C6.97875 13.0487 9.16625 14.63 15 14.63C20.8337 14.63 23.75 16.1113 23.75 19.815C23.75 23.5188 19.8325 25 15 25C10.1675 25 6.25 22.6788 6.25 19.815M15 2.5V27.5"
            stroke={color}
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
        />
    </Svg>

  );
};

export default Dollar;
