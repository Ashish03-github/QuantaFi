import React from 'react';
import Svg, {Path} from 'react-native-svg';

interface IconProps {
  testID?:string
  color?: string;
  height?: number;
  width?: number;
}

const MenuIcon = ({color = 'white', height = 25, width = 25, testID}: IconProps) => {
  return (
    <Svg testID={testID} width={width} height={height} viewBox="0 0 24 24" fill="none">
      <Path
        d="M4 5H14M4 12H20M4 19H20"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

export default MenuIcon;
