import {View, Text} from 'react-native';
import React from 'react';
import Svg, {Path} from 'react-native-svg';

interface IconProps {
  color?: string;
  height?: number;
  width?: number;
}

const RegulationsIcon = ({
  color = 'black',
  height = 30,
  width = 30,
}: IconProps) => {
  return (
    <Svg width={width} height={height} viewBox="0 0 30 30" fill="none">
      <Path
        d="M6 13C6 9.229 6 7.343 7.172 6.172C8.343 5 10.229 5 14 5H16C19.771 5 21.657 5 22.828 6.172C24 7.343 24 9.229 24 13V17C24 20.771 24 22.657 22.828 23.828C21.657 25 19.771 25 16 25H14C10.229 25 8.343 25 7.172 23.828C6 22.657 6 20.771 6 17V13Z"
        stroke={color}
        strokeWidth="1.5"
      />
      <Path
        d="M11 13H19M11 17H16"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </Svg>
  );
};

<svg
  width="30"
  height="30"
  viewBox="0 0 30 30"
  fill="none"
  xmlns="http://www.w3.org/2000/svg">
  <path
    d="M6 13C6 9.229 6 7.343 7.172 6.172C8.343 5 10.229 5 14 5H16C19.771 5 21.657 5 22.828 6.172C24 7.343 24 9.229 24 13V17C24 20.771 24 22.657 22.828 23.828C21.657 25 19.771 25 16 25H14C10.229 25 8.343 25 7.172 23.828C6 22.657 6 20.771 6 17V13Z"
    stroke="#4A4A4A"
    stroke-width="1.5"
  />
  <path
    d="M11 13H19M11 17H16"
    stroke="#4A4A4A"
    stroke-width="1.5"
    stroke-linecap="round"
  />
</svg>;

export default RegulationsIcon;
