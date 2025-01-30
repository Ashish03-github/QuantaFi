import React from 'react';
import Svg, {ClipPath, Defs, G, Path, Rect} from 'react-native-svg';

interface IconProps {
  color?: string;
  height?: number;
  width?: number;
}

const MapLayersIcon = ({
  color = 'black',
  height = 15,
  width = 15,
}: IconProps) => {
  return (
    <Svg width={width} height={height} viewBox="0 0 15 15" fill="none">
      <G clipPath="url(#clip0_166_160)">
        <Path
          d="M12.1875 6.09375L15 7.5L12.1875 8.90625L15 10.3125L7.5 14.0625L0 10.3125L2.8125 8.90625L0 7.5L2.8125 6.09375L0 4.6875L7.5 0.9375L15 4.6875L12.1875 6.09375ZM2.09473 4.6875L7.5 7.39014L12.9053 4.6875L7.5 1.98486L2.09473 4.6875ZM12.9053 10.3125L11.1401 9.43359L7.5 11.25L3.85986 9.43359L2.09473 10.3125L7.5 13.0151L12.9053 10.3125ZM7.5 10.2026L12.9053 7.5L11.1401 6.62109L7.5 8.4375L3.85986 6.62109L2.09473 7.5L7.5 10.2026Z"
          fill={color}
        />
      </G>
      <Defs>
        <ClipPath id="clip0_166_160">
          <Rect width="15" height="15" fill="white" />
        </ClipPath>
      </Defs>
    </Svg>
  );
};

export default MapLayersIcon;
