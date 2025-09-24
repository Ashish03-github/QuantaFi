import React from 'react';
import Svg, {Path} from 'react-native-svg';

interface IconProps {
  testID?:string
  color?: string;
  height?: number;
  width?: number;
}

const BellIcon = ({color = 'white', height = 25, width = 25, testID}: IconProps) => {
  return (
    <Svg testID={testID} width={width} height={height} viewBox="0 0 24 24" fill="none">
      <Path
        d="M18.7501 9.71V9.005C18.7501 5.136 15.7261 2 12.0001 2C8.27406 2 5.25006 5.136 5.25006 9.005V9.71C5.25127 10.5516 5.01111 11.3758 4.55806 12.085L3.45006 13.81C2.43906 15.385 3.21106 17.526 4.97006 18.024C9.56635 19.3257 14.4338 19.3257 19.0301 18.024C20.7891 17.526 21.5611 15.385 20.5501 13.811L19.4421 12.086C18.9887 11.3769 18.7482 10.5527 18.7491 9.711L18.7501 9.71Z"
        stroke={color}
        strokeWidth="1.5"
      />
      <Path
        d="M7.5 19C8.155 20.748 9.922 22 12 22C14.078 22 15.845 20.748 16.5 19"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </Svg>
  );
};

export default BellIcon;
