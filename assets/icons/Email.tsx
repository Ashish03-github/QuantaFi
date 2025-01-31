import React from 'react';
import Svg, {Path} from 'react-native-svg';

interface IconProps {
  color?: string;
  height?: number;
  width?: number;
}

const EmailIcon = ({color = 'black', height = 30, width = 30}: IconProps) => {
  return (
    <Svg width={width} height={height} viewBox="0 0 30 30" fill="none">
      <Path
        d="M21.4775 4.375H8.35248C5.59105 4.375 3.35248 6.61358 3.35248 9.375V20.625C3.35248 23.3864 5.59105 25.625 8.35248 25.625H21.4775C24.2389 25.625 26.4775 23.3864 26.4775 20.625V9.375C26.4775 6.61358 24.2389 4.375 21.4775 4.375Z"
        stroke={color}
        strokeWidth="1.5"
      />
      <Path
        d="M3.41125 9.48749L12.4175 14.65C13.1722 15.0879 14.0293 15.3186 14.9019 15.3186C15.7745 15.3186 16.6315 15.0879 17.3863 14.65L26.4175 9.48749"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

export default EmailIcon;
