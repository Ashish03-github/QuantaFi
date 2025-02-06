import React from 'react';
import Svg, {Path} from 'react-native-svg';

interface IconProps {
  color?: string;
  height?: number;
  width?: number;
}

const BudgetIcon = ({color = 'black', height = 24, width = 24}: IconProps) => {
  return (
    <Svg width={width} height={height} viewBox="0 0 24 24" fill="none">
      <Path
        d="M18.417 8.148C18.417 5.858 15.544 4 12 4C8.456 4 5.583 5.857 5.583 8.148C5.583 10.439 7.333 11.704 12 11.704C16.667 11.704 19 12.889 19 15.852C19 18.815 15.866 20 12 20C8.134 20 5 18.143 5 15.852M12 2V22"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

export default BudgetIcon;
