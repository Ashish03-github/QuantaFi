import React from 'react';
import {CustomizableSkeleton} from '../../../../components/common';
import {moderateScale, verticalScale} from '../../../../theme/scale';
import {SCREEN_WIDTH} from '../../../../theme/layout';

const RecentExpensesSkeleton: React.FC = () => {
  return (
    <CustomizableSkeleton
      testID="skeleton-loader"
      card={1}
      style={{
        marginHorizontal: moderateScale(16),
        marginTop: verticalScale(20),
      }}
      cardWidth={SCREEN_WIDTH}
      cardHeight={verticalScale(130)}
    />
  );
};

export default RecentExpensesSkeleton;
