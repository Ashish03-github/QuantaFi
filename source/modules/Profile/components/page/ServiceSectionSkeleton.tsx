import { View, Text } from 'react-native';
import React from 'react';
import { CustomizableSkeleton } from '../../../../components/common';
import { scale } from '../../../../theme/scale';

const ServiceSectionSkeleton = () => {
  return <CustomizableSkeleton card={1} cardHeight={scale(300)} style={{marginTop:scale(20)}} />;
};

export default ServiceSectionSkeleton;
