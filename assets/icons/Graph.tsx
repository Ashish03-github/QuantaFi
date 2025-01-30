import React from 'react';
import Svg, {Path} from 'react-native-svg';

interface IconProps {
  color?: string;
  height?: number;
  width?: number;
}

const GraphIcon = ({color = 'black', height = 30, width = 30}: IconProps) => {
  return (
    <Svg width={width} height={height} viewBox="0 0 30 30" fill="none">
      <Path
        d="M3.75 23.75H26.25V26.25H3.75V23.75ZM7.5 20C8.875 20 10 18.875 10 17.5C10 16.875 9.75 16.25 9.375 15.875L11 12.5H11.25C11.875 12.5 12.5 12.25 12.875 11.875L16.25 13.625V13.75C16.25 15.125 17.375 16.25 18.75 16.25C20.125 16.25 21.25 15.125 21.25 13.75C21.25 13.125 21 12.625 20.625 12.125L22.25 8.75H22.5C23.875 8.75 25 7.625 25 6.25C25 4.875 23.875 3.75 22.5 3.75C21.125 3.75 20 4.875 20 6.25C20 6.875 20.25 7.5 20.625 7.875L19 11.25H18.75C18.125 11.25 17.5 11.5 17.125 11.875L13.75 10.25V10C13.75 8.625 12.625 7.5 11.25 7.5C9.875 7.5 8.75 8.625 8.75 10C8.75 10.625 9 11.25 9.375 11.625L7.75 15H7.5C6.125 15 5 16.125 5 17.5C5 18.875 6.125 20 7.5 20Z"
        fill={color}
      />
    </Svg>
  );
};

export default GraphIcon;
