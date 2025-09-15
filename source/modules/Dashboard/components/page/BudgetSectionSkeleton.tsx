import {View, Text} from 'react-native';
import React from 'react';
import {scale} from '../../../../theme/scale';
import {CustomizableSkeleton} from '../../../../components/common';
import useDashboardStyle from '../../styles/useDashboardStyle';

interface Props {
  testID?: string;
}
const BudgetSectionSkeleton: React.FC<Props> = props => {
  const {styles} = useDashboardStyle();
  return (
    <>
      <CustomizableSkeleton
        testID={props.testID}
        card={1}
        cardWidth={120}
        cardHeight={35}
        style={{alignSelf: 'flex-end'}}
      />

      <View style={styles.budgetGraphSectionContainer}>
        <View style={{flex: 0.5}}>
          <CustomizableSkeleton
            card={1}
            borderRadius={200}
            style={{width: scale(130), height: scale(130)}}
          />
        </View>
        <View style={styles.graphItemsContainer}>
          <CustomizableSkeleton
            card={3}
            borderRadius={10}
            cardWidth={50}
            cardHeight={80}
          />
        </View>
      </View>
    </>
  );
};

export default BudgetSectionSkeleton;
