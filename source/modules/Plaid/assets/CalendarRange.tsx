import React from 'react';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {IconProps} from '../types/commonTypes';
import {scale} from '../../../theme/scale';

const CalendarRange = ({
  testID,
  iconName = 'calendar-range',
  size = 24,
  color = '#88E1FA',
}: IconProps) => {
  return (
    <MaterialCommunityIcons
      testID={testID}
      name={iconName}
      size={scale(size)}
      color={color}
    />
  );
};

export default CalendarRange;

