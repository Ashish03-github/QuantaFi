import React from 'react';
import Svg, {Path} from 'react-native-svg';

interface IconProps {
  color?: string;
  height?: number;
  width?: number;
}

const LockIcon = ({color = 'black', height = 30, width = 30}: IconProps) => {
  return (
    <Svg width={width} height={height} viewBox="0 0 30 30" fill="none">
      <Path
        d="M18.1138 19.375H18.125M11.875 19.375H11.8862M5.335 23.5563C5.61625 25.6438 7.345 27.28 9.45 27.3763C11.22 27.4575 13.0187 27.5 15 27.5C16.9813 27.5 18.78 27.4575 20.55 27.375C22.655 27.28 24.3838 25.6438 24.665 23.5563C24.8488 22.1938 25 20.7975 25 19.375C25 17.9525 24.8488 16.5563 24.665 15.1938C24.3838 13.1063 22.655 11.47 20.55 11.3738C18.7012 11.2893 16.8507 11.248 15 11.25C13.0187 11.25 11.22 11.2925 9.45 11.375C7.345 11.47 5.61625 13.1063 5.335 15.1938C5.15 16.5563 5 17.9525 5 19.375C5 20.7975 5.15125 22.1938 5.335 23.5563Z"
        stroke={color}
        stroke-width="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M9.375 11.25V8.125C9.375 6.63316 9.96763 5.20242 11.0225 4.14752C12.0774 3.09263 13.5082 2.5 15 2.5C16.4918 2.5 17.9226 3.09263 18.9775 4.14752C20.0324 5.20242 20.625 6.63316 20.625 8.125V11.25"
        stroke={color}
        stroke-width="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

export default LockIcon;
