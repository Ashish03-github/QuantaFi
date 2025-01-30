import React from 'react';
import Svg, {Path} from 'react-native-svg';

interface IconProps {
  color?: string;
  height?: number;
  width?: number;
}

const LogoutIcon = ({color = 'black', height = 25, width = 25}: IconProps) => {
  return (
    <Svg width={width} height={height} viewBox="0 0 30 30" fill="none">
      <Path
        d="M25 15H13.125M22.5 18.75L26.25 15L22.5 11.25M16.25 8.75V7.5C16.25 6.83696 15.9866 6.20107 15.5178 5.73223C15.0489 5.26339 14.413 5 13.75 5H7.5C6.83696 5 6.20107 5.26339 5.73223 5.73223C5.26339 6.20107 5 6.83696 5 7.5V22.5C5 23.163 5.26339 23.7989 5.73223 24.2678C6.20107 24.7366 6.83696 25 7.5 25H13.75C14.413 25 15.0489 24.7366 15.5178 24.2678C15.9866 23.7989 16.25 23.163 16.25 22.5V21.25"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

export default LogoutIcon;
